const UID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;
const REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;

function assertUid(uid) {
  if (typeof uid !== 'string' || !UID_PATTERN.test(uid)) {
    const error = new Error('A valid parent UID is required.');
    error.code = 'invalid-argument';
    throw error;
  }
}

function assertRequestId(requestId) {
  if (typeof requestId !== 'string' || !REQUEST_ID_PATTERN.test(requestId)) {
    const error = new Error('A valid opaque deletion request ID is required.');
    error.code = 'invalid-argument';
    throw error;
  }
}

function isPreconditionFailure(error) {
  return error?.code === 412 || error?.code === '412'
    || error?.code === 'conditionNotMet';
}

async function readJsonObject(file) {
  const [exists] = await file.exists();
  if (!exists) return null;
  const [[contents], [metadata]] = await Promise.all([
    file.download(),
    file.getMetadata()
  ]);
  let value;
  try {
    value = JSON.parse(contents.toString('utf8'));
  } catch {
    const error = new Error('Deletion ledger object contains invalid JSON.');
    error.code = 'failed-precondition';
    throw error;
  }
  return { value, generation: String(metadata.generation) };
}

/**
 * Cloud Storage-backed deletion ledger.
 *
 * The mutable workflow ledger and immutable tombstones MUST use separate
 * buckets. The tombstone bucket can enforce retention without blocking state
 * updates in the workflow bucket. Neither bucket may be a Firestore backup
 * bucket. This adapter creates no cloud resources and is not wired to a callable.
 */
export function createCloudStorageDeletionLedger({ ledgerBucket, tombstoneBucket }) {
  if (!ledgerBucket?.file || typeof ledgerBucket.getFiles !== 'function'
    || !tombstoneBucket?.file) {
    throw new TypeError('Separate workflow-ledger and tombstone Cloud Storage buckets are required.');
  }
  if (ledgerBucket === tombstoneBucket
    || (ledgerBucket.name && tombstoneBucket.name && ledgerBucket.name === tombstoneBucket.name)) {
    throw new TypeError('Workflow ledger and immutable tombstones must use different buckets.');
  }

  const requestFile = uid => ledgerBucket.file(`deletion-requests/v1/${uid}.json`);
  const tombstoneFile = uid => tombstoneBucket.file(`deletion-tombstones/v1/${uid}.json`);

  async function get(uid) {
    assertUid(uid);
    const record = await readJsonObject(requestFile(uid));
    if (!record) return null;
    if (record.value.uid !== uid || typeof record.value.requestId !== 'string') {
      const error = new Error('Deletion request identity does not match its storage key.');
      error.code = 'failed-precondition';
      throw error;
    }
    return { ...record.value, _generation: record.generation };
  }

  async function createRequest({ uid, requestId, createdAt }) {
    assertUid(uid);
    assertRequestId(requestId);
    if (typeof createdAt !== 'string' || !Number.isFinite(Date.parse(createdAt))) {
      const error = new Error('A valid request timestamp is required.');
      error.code = 'invalid-argument';
      throw error;
    }
    const record = {
      schemaVersion: 1, uid, requestId, status: 'REQUESTED',
      createdAt, attemptCount: 0, lastErrorCode: null
    };
    try {
      await requestFile(uid).save(JSON.stringify(record), {
        resumable: false,
        preconditionOpts: { ifGenerationMatch: 0 },
        metadata: { contentType: 'application/json', cacheControl: 'no-store' }
      });
      return record;
    } catch (error) {
      if (!isPreconditionFailure(error)) throw error;
      const existing = await get(uid);
      if (existing?.requestId === requestId) return existing;
      const conflict = new Error('A deletion request already exists for this account.');
      conflict.code = 'already-exists';
      throw conflict;
    }
  }

  async function writeTombstone({ uid, requestId, createdAt }) {
    assertUid(uid);
    assertRequestId(requestId);
    const payload = {
      schemaVersion: 1, uid, requestId, createdAt,
      tombstonedAt: new Date().toISOString(), reason: 'parent_account_deletion'
    };
    const file = tombstoneFile(uid);
    try {
      await file.save(JSON.stringify(payload), {
        resumable: false,
        preconditionOpts: { ifGenerationMatch: 0 },
        metadata: { contentType: 'application/json', cacheControl: 'no-store' }
      });
    } catch (error) {
      if (!isPreconditionFailure(error)) throw error;
      const existing = await readJsonObject(file);
      if (existing?.value?.uid !== uid || existing?.value?.requestId !== requestId) {
        const conflict = new Error('An existing tombstone conflicts with this deletion request.');
        conflict.code = 'failed-precondition';
        throw conflict;
      }
    }
    const verified = await readJsonObject(file);
    return {
      verified: verified?.value?.uid === uid
        && verified?.value?.requestId === requestId
    };
  }

  async function listPending({ limit = 50, maxScanned = 500 } = {}) {
    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      const error = new Error('Pending deletion limit must be from 1 to 100.');
      error.code = 'invalid-argument';
      throw error;
    }
    if (!Number.isInteger(maxScanned) || maxScanned < limit || maxScanned > 5000) {
      const error = new Error('Pending deletion scan limit must be between batch size and 5000.');
      error.code = 'invalid-argument';
      throw error;
    }
    if (typeof ledgerBucket.getFiles !== 'function') {
      throw new TypeError('The configured Cloud Storage bucket must support object listing.');
    }

    const pending = [];
    let scanned = 0;
    let pageQuery = {
      prefix: 'deletion-requests/v1/',
      autoPaginate: false,
      maxResults: Math.min(100, maxScanned)
    };

    while (pageQuery && scanned < maxScanned && pending.length < limit) {
      const [files, nextQuery] = await ledgerBucket.getFiles({
        ...pageQuery,
        maxResults: Math.min(100, maxScanned - scanned)
      });
      if (!Array.isArray(files) || files.length === 0) break;

      for (const file of files) {
        scanned++;
        const objectName = typeof file.name === 'string' ? file.name : '';
        const objectPrefix = 'deletion-requests/v1/';
        const objectSuffix = '.json';
        if (!objectName.startsWith(objectPrefix) || !objectName.endsWith(objectSuffix)) continue;
        const uid = objectName.slice(objectPrefix.length, -objectSuffix.length);
        if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) continue;
        const record = await readJsonObject(file);
        if (!record || record.value.uid !== uid) continue;
        if (['REQUESTED', 'TOMBSTONED', 'FIRESTORE_PURGED', 'AUTH_PURGED'].includes(record.value.status)) {
          pending.push({
            uid,
            requestId: record.value.requestId,
            status: record.value.status,
            createdAt: record.value.createdAt
          });
          if (pending.length >= limit || scanned >= maxScanned) break;
        }
      }
      pageQuery = nextQuery || null;
    }

    pending.sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    return pending;
  }

  async function transition(uid, expectedState, nextState, metadata = {}) {
    assertUid(uid);
    const file = requestFile(uid);
    const current = await readJsonObject(file);
    if (!current || current.value.uid !== uid || current.value.status !== expectedState) {
      const error = new Error('Deletion ledger state changed or does not match the expected state.');
      error.code = 'aborted';
      throw error;
    }
    const next = {
      ...current.value,
      ...metadata,
      status: nextState,
      attemptCount: Number(current.value.attemptCount || 0) + 1
    };
    delete next._generation;
    try {
      await file.save(JSON.stringify(next), {
        resumable: false,
        preconditionOpts: { ifGenerationMatch: Number(current.generation) },
        metadata: { contentType: 'application/json', cacheControl: 'no-store' }
      });
    } catch (error) {
      if (isPreconditionFailure(error)) {
        const conflict = new Error('Concurrent deletion ledger update detected.');
        conflict.code = 'aborted';
        throw conflict;
      }
      throw error;
    }
    const verified = await get(uid);
    if (verified?.status !== nextState || verified?.requestId !== current.value.requestId) {
      const error = new Error('Deletion ledger transition could not be verified.');
      error.code = 'failed-precondition';
      throw error;
    }
    return verified;
  }

  return Object.freeze({ get, createRequest, writeTombstone, transition, listPending });
}

const UID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;
const REQUEST_ID_PATTERN = /^[A-Za-z0-9_-]{8,128}$/;
const PREFIX = 'deletion-tombstones/v1/';

function invalid(message) {
  const error = new Error(message);
  error.code = 'failed-precondition';
  return error;
}

async function readObject(file) {
  const [exists] = await file.exists();
  if (!exists) throw invalid('A listed deletion tombstone disappeared during reconciliation.');
  const [[contents]] = await Promise.all([file.download()]);
  let value;
  try {
    value = JSON.parse(contents.toString('utf8'));
  } catch {
    throw invalid('A deletion tombstone contains invalid JSON.');
  }
  return value;
}

/**
 * Replays independent deletion tombstones after a Firestore backup restore.
 * All tombstones are enumerated and validated before the first destructive
 * operation. Run only with application traffic blocked and an environment-
 * specific tombstone bucket supplied by the incident commander.
 */
export function createDeletionRestoreReconciler({
  tombstoneBucket,
  deletionGate,
  firestorePurger,
  ledger,
  maxTombstones = 10000
}) {
  if (typeof tombstoneBucket?.getFiles !== 'function'
    || typeof tombstoneBucket?.file !== 'function'
    || typeof deletionGate?.lock !== 'function'
    || typeof firestorePurger?.purgeParentTree !== 'function'
    || typeof firestorePurger?.verifyParentTreeAbsent !== 'function'
    || typeof ledger?.get !== 'function'
    || typeof ledger?.createRequest !== 'function') {
    throw new TypeError('Tombstone bucket, deletion gate, Firestore purger, and workflow ledger are required.');
  }
  if (!Number.isInteger(maxTombstones) || maxTombstones < 1 || maxTombstones > 100000) {
    throw new TypeError('Maximum tombstone count must be between 1 and 100000.');
  }

  async function enumerateAndValidate() {
    const validated = [];
    let pageQuery = { prefix: PREFIX, autoPaginate: false, maxResults: 100 };
    while (pageQuery) {
      const [files, nextQuery] = await tombstoneBucket.getFiles({
        ...pageQuery,
        maxResults: Math.min(100, maxTombstones + 1 - validated.length)
      });
      if (!Array.isArray(files)) throw invalid('Tombstone enumeration returned an invalid page.');
      for (const file of files) {
        const name = typeof file.name === 'string' ? file.name : '';
        if (!name.startsWith(PREFIX) || !name.endsWith('.json')) {
          throw invalid('Unexpected object found in the deletion tombstone prefix.');
        }
        const uid = name.slice(PREFIX.length, -5);
        if (!UID_PATTERN.test(uid)) throw invalid('A tombstone object key contains an invalid UID.');
        const value = await readObject(file);
        if (value?.schemaVersion !== 1 || value.uid !== uid
          || typeof value.requestId !== 'string' || !REQUEST_ID_PATTERN.test(value.requestId)
          || value.reason !== 'parent_account_deletion'
          || typeof value.createdAt !== 'string' || !Number.isFinite(Date.parse(value.createdAt))
          || typeof value.tombstonedAt !== 'string' || !Number.isFinite(Date.parse(value.tombstonedAt))) {
          throw invalid('A deletion tombstone failed schema or identity validation.');
        }
        validated.push({
          uid,
          requestId: value.requestId,
          createdAt: value.createdAt,
          tombstonedAt: value.tombstonedAt
        });
        if (validated.length > maxTombstones) {
          throw invalid('Tombstone count exceeds the configured reconciliation safety limit.');
        }
      }
      pageQuery = nextQuery || null;
    }
    return validated;
  }

  async function reconcile() {
    const tombstones = await enumerateAndValidate();
    const results = [];
    for (const tombstone of tombstones) {
      const lock = await deletionGate.lock({
        uid: tombstone.uid,
        requestId: tombstone.requestId,
        requestedAt: tombstone.createdAt
      });
      if (lock?.requestId !== tombstone.requestId) {
        throw invalid('Firestore deletion barrier conflicts with the immutable tombstone.');
      }

      await firestorePurger.purgeParentTree(tombstone.uid);
      if (await firestorePurger.verifyParentTreeAbsent(tombstone.uid) !== true) {
        throw invalid('A restored parent tree could not be verified as absent.');
      }

      let workflow = await ledger.get(tombstone.uid);
      if (!workflow) {
        workflow = await ledger.createRequest({
          uid: tombstone.uid,
          requestId: tombstone.requestId,
          createdAt: tombstone.createdAt
        });
      }
      if (workflow?.requestId !== tombstone.requestId) {
        throw invalid('Workflow ledger request ID conflicts with the immutable tombstone.');
      }
      results.push({ uid: tombstone.uid, requestId: tombstone.requestId, parentTreeAbsent: true });
    }
    return Object.freeze({
      enumerated: tombstones.length,
      reconciled: results.length,
      results
    });
  }

  return Object.freeze({ reconcile });
}

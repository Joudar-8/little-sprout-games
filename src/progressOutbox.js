const DB_NAME = 'montisprout_sync_v1';
const DB_VERSION = 1;
const STORE_NAME = 'sessionOutbox';
const MAX_EVENT_DURATION_SECONDS = 60 * 60;
const MAX_TIMESTAMP_SKEW_MS = 7 * 24 * 60 * 60 * 1000;
const RETRY_BASE_DELAY_MS = 15 * 1000;
const RETRY_MAX_DELAY_MS = 6 * 60 * 60 * 1000;
export const MAX_DELIVERY_ATTEMPTS = 8;

export function getRetryDelayMs(attemptCount) {
  if (!Number.isInteger(attemptCount) || attemptCount < 1) {
    throw new TypeError('A positive retry attempt count is required.');
  }
  return Math.min(RETRY_BASE_DELAY_MS * (2 ** Math.min(attemptCount - 1, 20)), RETRY_MAX_DELAY_MS);
}

export function isRetryDue(record, now = Date.now()) {
  if (!record || record.status !== 'pending') return false;
  if (record.attemptCount >= MAX_DELIVERY_ATTEMPTS) return false;
  const dueAt = record.nextAttemptAt ? Date.parse(record.nextAttemptAt) : 0;
  return Number.isFinite(dueAt) && dueAt <= now;
}

const SUPPORTED_LANGUAGES = new Set([
  'en-US', 'en-GB', 'ar', 'de-DE', 'fr-FR', 'sk-SK', 'cs-CZ', 'hu-HU'
]);

function requestValue(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB request failed.'));
  });
}

function transactionDone(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error || new Error('IndexedDB transaction aborted.'));
    transaction.onerror = () => reject(transaction.error || new Error('IndexedDB transaction failed.'));
  });
}

function canonicalEvent(event) {
  return JSON.stringify({
    schemaVersion: event.schemaVersion,
    eventId: event.eventId,
    parentUid: event.parentUid,
    childId: event.childId,
    gameId: event.gameId,
    categoryId: event.categoryId,
    learningLevel: event.learningLevel,
    starsEarned: event.starsEarned,
    durationSeconds: event.durationSeconds,
    completedAt: event.completedAt
  });
}

export function validateLearningSessionEvent(input, now = Date.now()) {
  if (!input || typeof input !== 'object') throw new TypeError('A learning session event is required.');
  const allowedFields = new Set([
    'schemaVersion', 'eventId', 'parentUid', 'childId', 'gameId', 'categoryId',
    'learningLevel', 'starsEarned', 'durationSeconds', 'completedAt'
  ]);
  if (Object.keys(input).some((key) => !allowedFields.has(key))) {
    throw new TypeError('Learning session event contains unsupported fields.');
  }
  if (input.schemaVersion !== 1) throw new TypeError('Unsupported learning session schema.');
  if (typeof input.eventId !== 'string'
    || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.eventId)) {
    throw new TypeError('A UUID v4 event ID is required.');
  }
  if (typeof input.parentUid !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(input.parentUid)) {
    throw new TypeError('A registered parent UID is required; guest events are local only.');
  }
  if (typeof input.childId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(input.childId)) {
    throw new TypeError('A valid child profile ID is required.');
  }
  if (!Number.isInteger(input.gameId) || input.gameId < 1 || input.gameId > 36) {
    throw new TypeError('Invalid game ID.');
  }
  if (typeof input.categoryId !== 'string' || !/^[a-z][a-z0-9_-]{1,48}$/.test(input.categoryId)) {
    throw new TypeError('Invalid category ID.');
  }
  if (!Number.isInteger(input.learningLevel) || input.learningLevel < 1 || input.learningLevel > 3) {
    throw new TypeError('Invalid learning level.');
  }
  if (!Number.isInteger(input.starsEarned) || input.starsEarned < 0 || input.starsEarned > 3) {
    throw new TypeError('Invalid stars value.');
  }
  if (!Number.isInteger(input.durationSeconds) || input.durationSeconds < 1
    || input.durationSeconds > MAX_EVENT_DURATION_SECONDS) {
    throw new TypeError('Invalid session duration.');
  }
  if (typeof input.completedAt !== 'string' || !Number.isFinite(Date.parse(input.completedAt))) {
    throw new TypeError('A valid completion timestamp is required.');
  }
  const completedMs = Date.parse(input.completedAt);
  if (Math.abs(now - completedMs) > MAX_TIMESTAMP_SKEW_MS) {
    throw new TypeError('Completion timestamp is outside the permitted time window.');
  }

  return Object.freeze({
    schemaVersion: 1,
    eventId: input.eventId,
    parentUid: input.parentUid,
    childId: input.childId,
    gameId: input.gameId,
    categoryId: input.categoryId,
    learningLevel: input.learningLevel,
    starsEarned: input.starsEarned,
    durationSeconds: input.durationSeconds,
    completedAt: new Date(completedMs).toISOString()
  });
}

export function createLearningSessionEvent({
  parentUid, childId, gameId, categoryId, learningLevel,
  starsEarned = 3, durationSeconds, completedAt = new Date().toISOString()
}) {
  if (!globalThis.crypto?.randomUUID) {
    throw new Error('Secure UUID generation is unavailable on this device.');
  }
  return validateLearningSessionEvent({
    schemaVersion: 1,
    eventId: globalThis.crypto.randomUUID(),
    parentUid,
    childId,
    gameId,
    categoryId,
    learningLevel,
    starsEarned,
    durationSeconds,
    completedAt
  });
}

export function openProgressOutbox(indexedDBImpl = globalThis.indexedDB) {
  if (!indexedDBImpl?.open) return Promise.reject(new Error('IndexedDB is unavailable.'));
  return new Promise((resolve, reject) => {
    const request = indexedDBImpl.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'eventId' });
        store.createIndex('byParentUid', 'parentUid', { unique: false });
        store.createIndex('byStatus', 'status', { unique: false });
        store.createIndex('byCreatedAt', 'createdAt', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Unable to open the progress outbox.'));
    request.onblocked = () => reject(new Error('Progress outbox upgrade is blocked by another open tab.'));
  });
}

export async function enqueueLearningSession(db, input, now = Date.now()) {
  const event = validateLearningSessionEvent(input, now);
  const record = {
    ...event,
    status: 'pending',
    attemptCount: 0,
    createdAt: new Date(now).toISOString(),
    lastAttemptAt: null,
    lastErrorCode: null,
    localAppliedAt: null
  };
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const done = transactionDone(tx);
  const request = tx.objectStore(STORE_NAME).add(record);
  try {
    await requestValue(request);
    await done;
    return { status: 'queued', eventId: event.eventId };
  } catch (error) {
    try { await done; } catch { /* a duplicate key aborts the transaction */ }
    if (error?.name !== 'ConstraintError') throw error;
    const existing = await getOutboxEvent(db, event.eventId);
    if (!existing || canonicalEvent(existing) !== canonicalEvent(event)) {
      throw new Error('EVENT_ID_CONFLICT');
    }
    return { status: 'already_queued', eventId: event.eventId };
  }
}

export async function getOutboxEvent(db, eventId) {
  const tx = db.transaction(STORE_NAME, 'readonly');
  const done = transactionDone(tx);
  const result = await requestValue(tx.objectStore(STORE_NAME).get(eventId));
  await done;
  return result || null;
}

export async function listPendingLearningSessions(db, parentUid, now = Date.now()) {
  if (typeof parentUid !== 'string' || !parentUid) throw new TypeError('Parent UID is required.');
  const tx = db.transaction(STORE_NAME, 'readonly');
  const done = transactionDone(tx);
  const request = tx.objectStore(STORE_NAME).index('byParentUid').getAll(parentUid);
  const records = await requestValue(request);
  await done;
  return records.filter((record) => isRetryDue(record, now))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

export async function updateOutboxStatus(db, eventId, parentUid, status, details = {}, now = Date.now()) {
  const transitions = {
    pending: ['in_flight'],
    in_flight: ['pending', 'accepted', 'rejected'],
    accepted: [],
    rejected: []
  };
  if (!Object.prototype.hasOwnProperty.call(transitions, status)) {
    throw new TypeError('Invalid outbox status.');
  }
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const done = transactionDone(tx);
  const store = tx.objectStore(STORE_NAME);
  const request = store.get(eventId);
  const result = await new Promise((resolve, reject) => {
    request.onsuccess = () => {
      const record = request.result;
      if (!record || record.parentUid !== parentUid) {
        reject(new Error('OUTBOX_EVENT_NOT_FOUND'));
        return;
      }
      if (!transitions[record.status]?.includes(status)) {
        reject(new Error('INVALID_OUTBOX_STATE_TRANSITION'));
        return;
      }
      record.status = status;
      if (status === 'in_flight') {
        record.attemptCount += 1;
        record.lastAttemptAt = new Date(now).toISOString();
        record.nextAttemptAt = null;
      }
      if (status === 'pending') {
        record.nextAttemptAt = new Date(now + getRetryDelayMs(Math.max(1, record.attemptCount))).toISOString();
      }
      if (status === 'rejected') record.nextAttemptAt = null;
      if (status === 'pending' || status === 'rejected') {
        record.lastErrorCode = typeof details.errorCode === 'string'
          ? details.errorCode.slice(0, 64) : null;
      }
      const putRequest = store.put(record);
      putRequest.onsuccess = () => resolve(record);
      putRequest.onerror = () => reject(putRequest.error || new Error('Unable to update outbox event.'));
    };
    request.onerror = () => reject(request.error || new Error('Unable to read outbox event.'));
  });
  await done;
  return result;
}


/**
 * Recover attempts interrupted by process termination or device shutdown.
 * Only stale in-flight records belonging to the signed-in parent are reset.
 */
export async function recoverStaleInFlightEvents(
  db,
  parentUid,
  { staleAfterMs = 2 * 60 * 1000, now = Date.now() } = {}
) {
  if (typeof parentUid !== 'string' || !parentUid) {
    throw new TypeError('Parent UID is required.');
  }
  if (!Number.isFinite(staleAfterMs) || staleAfterMs < 1000) {
    throw new TypeError('A stale threshold of at least 1000ms is required.');
  }
  if (!Number.isFinite(now)) throw new TypeError('A valid recovery timestamp is required.');

  const cutoff = now - staleAfterMs;
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const done = transactionDone(tx);
  const store = tx.objectStore(STORE_NAME);
  const records = await requestValue(store.index('byParentUid').getAll(parentUid));
  let recovered = 0;

  for (const record of records) {
    if (record.status !== 'in_flight') continue;
    const lastAttemptMs = Date.parse(record.lastAttemptAt || '');
    if (!Number.isFinite(lastAttemptMs) || lastAttemptMs > cutoff) continue;
    if (record.attemptCount >= MAX_DELIVERY_ATTEMPTS) {
      record.status = 'rejected';
      record.lastErrorCode = 'MAX_ATTEMPTS_EXCEEDED';
      record.nextAttemptAt = null;
      store.put(record);
      recovered += 1;
      continue;
    }
    record.status = 'pending';
    record.nextAttemptAt = new Date(now + getRetryDelayMs(Math.max(1, record.attemptCount))).toISOString();
    record.lastErrorCode = 'INTERRUPTED_ATTEMPT';
    record.recoveredAt = new Date(now).toISOString();
    store.put(record);
    recovered += 1;
  }

  await done;
  return recovered;
}


/**
 * Return queued events whose local progress projection was not confirmed.
 * This makes the enqueue -> local projection sequence recoverable after a crash.
 */
export async function listUnappliedLearningSessions(db, parentUid) {
  if (typeof parentUid !== 'string' || !parentUid) throw new TypeError('Parent UID is required.');
  const tx = db.transaction(STORE_NAME, 'readonly');
  const done = transactionDone(tx);
  const records = await requestValue(tx.objectStore(STORE_NAME).index('byParentUid').getAll(parentUid));
  await done;
  return records.filter((record) => !record.localAppliedAt)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}

/**
 * Mark the local projection complete only after the idempotent store write.
 * A crash before this marker is safe: replaying the projection uses eventId.
 */
export async function markLearningSessionLocallyApplied(db, eventId, parentUid, appliedAt = new Date().toISOString()) {
  if (typeof parentUid !== 'string' || !parentUid) throw new TypeError('Parent UID is required.');
  if (typeof appliedAt !== 'string' || !Number.isFinite(Date.parse(appliedAt))) {
    throw new TypeError('A valid local projection timestamp is required.');
  }
  const tx = db.transaction(STORE_NAME, 'readwrite');
  const done = transactionDone(tx);
  const objectStore = tx.objectStore(STORE_NAME);
  const request = objectStore.get(eventId);
  const record = await requestValue(request);
  if (!record || record.parentUid !== parentUid) {
    tx.abort();
    try { await done; } catch { /* expected abort */ }
    throw new Error('OUTBOX_EVENT_NOT_FOUND');
  }
  if (!record.localAppliedAt) {
    record.localAppliedAt = new Date(appliedAt).toISOString();
    objectStore.put(record);
  }
  await done;
  return record;
}

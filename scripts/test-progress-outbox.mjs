import { indexedDB } from 'fake-indexeddb';
import assert from 'node:assert/strict';
import {
  createLearningSessionEvent,
  validateLearningSessionEvent,
  openProgressOutbox,
  enqueueLearningSession,
  listPendingLearningSessions,
  updateOutboxStatus,
  recoverStaleInFlightEvents,
  listUnappliedLearningSessions,
  markLearningSessionLocallyApplied,
  getOutboxEvent,
  getRetryDelayMs,
  isRetryDue
} from '../src/progressOutbox.js';

const now = Date.parse('2026-12-30T00:00:00.000Z');
const valid = {
  schemaVersion: 1,
  eventId: '123e4567-e89b-42d3-a456-426614174000',
  parentUid: 'firebase_parent_1',
  childId: 'child_abc_123',
  gameId: 7,
  categoryId: 'early_mathematics',
  learningLevel: 2,
  starsEarned: 3,
  durationSeconds: 95,
  completedAt: '2026-12-30T00:00:00.000Z'
};

assert.equal(getRetryDelayMs(1), 15_000);
assert.equal(getRetryDelayMs(2), 30_000);
assert.equal(getRetryDelayMs(20), 6 * 60 * 60 * 1000);
assert.throws(() => getRetryDelayMs(0), /retry attempt/);
assert.equal(isRetryDue({ status: 'pending', attemptCount: 0 }, now), true);
assert.equal(isRetryDue({ status: 'in_flight', attemptCount: 0 }, now), false);
assert.equal(isRetryDue({ status: 'pending', attemptCount: 8 }, now), false);
const normalized = validateLearningSessionEvent(valid, now);
assert.equal(normalized.completedAt, valid.completedAt);
assert.equal(Object.isFrozen(normalized), true);
assert.throws(() => validateLearningSessionEvent({ ...valid, parentUid: '' }, now), /registered parent UID/);
assert.throws(() => validateLearningSessionEvent({ ...valid, childId: '../other' }, now), /child profile ID/);
assert.throws(() => validateLearningSessionEvent({ ...valid, eventId: 'not-a-uuid' }, now), /UUID v4/);
assert.throws(() => validateLearningSessionEvent({ ...valid, starsEarned: 4 }, now), /stars value/);
assert.throws(() => validateLearningSessionEvent({ ...valid, durationSeconds: 3601 }, now), /duration/);
assert.throws(() => validateLearningSessionEvent({ ...valid, learningLevel: 4 }, now), /learning level/);
assert.throws(() => validateLearningSessionEvent({ ...valid, gameId: 37 }, now), /game ID/,
  'The client outbox must reject game IDs outside the 36-game catalog');
assert.throws(() => validateLearningSessionEvent({ ...valid, completedAt: '2020-01-01T00:00:00.000Z' }, now), /time window/);
assert.throws(() => validateLearningSessionEvent({ ...valid, extraPersonalData: 'child name' }, now), /unsupported fields/);

const generated = createLearningSessionEvent({
  parentUid: valid.parentUid,
  childId: valid.childId,
  gameId: valid.gameId,
  categoryId: valid.categoryId,
  learningLevel: valid.learningLevel,
  starsEarned: valid.starsEarned,
  durationSeconds: valid.durationSeconds,
  completedAt: valid.completedAt
});
assert.match(generated.eventId, /^[0-9a-f-]{36}$/i);
assert.equal(generated.parentUid, valid.parentUid);

const source = await (await import('node:fs/promises')).readFile(
  new URL('../src/progressOutbox.js', import.meta.url), 'utf8'
);
assert.match(source, /createObjectStore\(STORE_NAME, \{ keyPath: 'eventId' \}\)/);
assert.match(source, /createIndex\('byParentUid'/);
assert.match(source, /createIndex\('byStatus'/);
assert.match(source, /objectStore\(STORE_NAME\)\.add\(record\)/,
  'Enqueue must use atomic add to prevent overwriting an existing event ID');
assert.match(source, /canonicalEvent\(existing\) !== canonicalEvent\(event\)/,
  'Reusing an event ID with a changed payload must be rejected');
assert.match(source, /record\.parentUid !== parentUid/,
  'Status updates must be scoped to the owning parent');
assert.match(source, /records\.filter\(\(record\) => isRetryDue\(record, now\)\)/,
  'Pending events must be filtered by retry eligibility and backoff deadline');
assert.match(source, /record\.status !== 'pending'/,
  'Only pending events may become eligible for retry');
assert.match(source, /status === 'in_flight'/);
assert.match(source, /in_flight: \['pending', 'accepted', 'rejected'\]/,
  'In-flight events must allow retry, acceptance, and terminal rejection transitions');
assert.match(source, /INVALID_OUTBOX_STATE_TRANSITION/);
assert.match(source, /MAX_EVENT_DURATION_SECONDS/);
assert.match(source, /MAX_TIMESTAMP_SKEW_MS/);

await assert.rejects(() => openProgressOutbox(null), /IndexedDB is unavailable/);

const db = await openProgressOutbox(indexedDB);
try {
  assert.deepEqual(await enqueueLearningSession(db, valid, now), {
    status: 'queued', eventId: valid.eventId
  });
  assert.deepEqual(await enqueueLearningSession(db, valid, now), {
    status: 'already_queued', eventId: valid.eventId
  });
  await assert.rejects(
    () => enqueueLearningSession(db, { ...valid, starsEarned: 2 }, now),
    /EVENT_ID_CONFLICT/
  );
  assert.equal((await listPendingLearningSessions(db, valid.parentUid, now)).length, 1);
  assert.equal((await listPendingLearningSessions(db, 'another_parent')).length, 0);
  assert.equal((await listUnappliedLearningSessions(db, valid.parentUid)).length, 1,
    'New events must remain eligible for crash-recovery local projection');
  assert.equal((await listUnappliedLearningSessions(db, 'another_parent')).length, 0,
    'Unapplied event recovery must be parent-scoped');
  await markLearningSessionLocallyApplied(db, valid.eventId, valid.parentUid, '2026-12-30T00:00:01.000Z');
  await markLearningSessionLocallyApplied(db, valid.eventId, valid.parentUid, '2026-12-30T00:00:02.000Z');
  assert.equal((await listUnappliedLearningSessions(db, valid.parentUid)).length, 0,
    'Marking a local projection twice must remain idempotent');
  const locallyApplied = await getOutboxEvent(db, valid.eventId);
  assert.equal(locallyApplied.localAppliedAt, '2026-12-30T00:00:01.000Z',
    'The first local projection marker must be preserved');
  await assert.rejects(
    () => markLearningSessionLocallyApplied(db, valid.eventId, 'another_parent'),
    /OUTBOX_EVENT_NOT_FOUND/
  );
  await updateOutboxStatus(db, valid.eventId, valid.parentUid, 'in_flight');
  assert.equal((await listPendingLearningSessions(db, valid.parentUid)).length, 0);
  await updateOutboxStatus(db, valid.eventId, valid.parentUid, 'pending', { errorCode: 'NETWORK' }, now);
  assert.equal((await listPendingLearningSessions(db, valid.parentUid, now)).length, 0);
  assert.equal((await listPendingLearningSessions(db, valid.parentUid, now + 14_999)).length, 0);
  assert.equal((await listPendingLearningSessions(db, valid.parentUid, now + 15_000)).length, 1);
  await assert.rejects(
    () => updateOutboxStatus(db, valid.eventId, 'another_parent', 'accepted'),
    /OUTBOX_EVENT_NOT_FOUND/
  );
  await updateOutboxStatus(db, valid.eventId, valid.parentUid, 'in_flight', {}, now + 15_000);

  // Simulate the app being terminated after dispatch but before a response.
  await new Promise((resolve, reject) => {
    const interruptedTx = db.transaction('sessionOutbox', 'readwrite');
    const interruptedStore = interruptedTx.objectStore('sessionOutbox');
    interruptedTx.oncomplete = resolve;
    interruptedTx.onerror = () => reject(interruptedTx.error);
    interruptedTx.onabort = () => reject(interruptedTx.error);
    const getRequest = interruptedStore.get(valid.eventId);
    getRequest.onerror = () => reject(getRequest.error);
    getRequest.onsuccess = () => {
      const interrupted = getRequest.result;
      interrupted.lastAttemptAt = new Date(now - 10 * 60 * 1000).toISOString();
      const putRequest = interruptedStore.put(interrupted);
      putRequest.onerror = () => reject(putRequest.error);
    };
  });

  assert.equal(await recoverStaleInFlightEvents(db, valid.parentUid, {
    staleAfterMs: 2 * 60 * 1000,
    now
  }), 1);
  assert.equal((await listPendingLearningSessions(db, valid.parentUid, now + 29_999)).length, 0);
  assert.equal((await listPendingLearningSessions(db, valid.parentUid, now + 30_000)).length, 1);
  const recoveredRecord = await (await import('../src/progressOutbox.js')).getOutboxEvent(db, valid.eventId);
  assert.equal(recoveredRecord.lastErrorCode, 'INTERRUPTED_ATTEMPT');
  assert.equal(recoveredRecord.status, 'pending');

  await updateOutboxStatus(db, valid.eventId, valid.parentUid, 'in_flight');
  await updateOutboxStatus(db, valid.eventId, valid.parentUid, 'accepted');
  assert.equal((await listPendingLearningSessions(db, valid.parentUid)).length, 0);
  await assert.rejects(
    () => updateOutboxStatus(db, valid.eventId, valid.parentUid, 'pending'),
    /INVALID_OUTBOX_STATE_TRANSITION/
  );
} finally {
  db.close();
  indexedDB.deleteDatabase('montisprout_sync_v1');
}
console.log('Progress outbox event validation and contract tests passed.');

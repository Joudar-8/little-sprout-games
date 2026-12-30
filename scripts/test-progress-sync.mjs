import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { indexedDB } from 'fake-indexeddb';
import {
  createLearningSessionEvent,
  openProgressOutbox,
  enqueueLearningSession,
  getOutboxEvent,
  MAX_DELIVERY_ATTEMPTS,
  getRetryDelayMs
} from '../src/progressOutbox.js';
import { drainPendingLearningSessions } from '../src/progressSync.js';

const now = Date.parse('2026-12-30T00:00:00.000Z');

beforeEach(async () => {
  await new Promise((resolve, reject) => {
    const request = indexedDB.deleteDatabase('montisprout_sync_v1');
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error || new Error('Unable to reset progress outbox test database.'));
    request.onblocked = () => reject(new Error('Progress outbox test database reset was blocked.'));
  });
});
const identity = { uid: 'parent_1', emailVerified: true };
function createStore() {
  return {
    firebaseAuthenticated: true,
    getParent: () => ({ parent_id: 'parent_1', account_status: 'registered' }),
    getChildren: () => [{ child_id: 'child_1', parent_id: 'parent_1', cloud_synced: true }]
  };
}
async function seededOutbox() {
  const db = await openProgressOutbox(indexedDB);
  const event = createLearningSessionEvent({
    parentUid: 'parent_1', childId: 'child_1', gameId: 5, categoryId: 'math',
    learningLevel: 1, starsEarned: 3, durationSeconds: 30,
    completedAt: new Date(now).toISOString()
  });
  await enqueueLearningSession(db, event, now);
  db.close();
  return event;
}

test('drain marks a server-accepted event accepted', async () => {
  const event = await seededOutbox();
  const result = await drainPendingLearningSessions({
    identity, store: createStore(), indexedDBImpl: indexedDB, now,
    sendEvent: async (value) => ({ status: 'accepted', eventId: value.eventId })
  });
  assert.deepEqual(result, { accepted: 1, rejected: 0, pending: 0 });
  const db = await openProgressOutbox(indexedDB);
  const record = await getOutboxEvent(db, event.eventId);
  db.close();
  assert.equal(record.status, 'accepted');
});

test('transient failures return the event to pending with backoff', async () => {
  const event = await seededOutbox();
  const result = await drainPendingLearningSessions({
    identity, store: createStore(), indexedDBImpl: indexedDB, now,
    sendEvent: async () => { throw Object.assign(new Error('offline'), { code: 'functions/unavailable' }); }
  });
  assert.deepEqual(result, { accepted: 0, rejected: 0, pending: 1 });
  const db = await openProgressOutbox(indexedDB);
  const record = await getOutboxEvent(db, event.eventId);
  db.close();
  assert.equal(record.status, 'pending');
  assert.equal(record.nextAttemptAt, new Date(now + 15_000).toISOString());
});

test('permanent validation failures are retained as rejected', async () => {
  const event = await seededOutbox();
  const result = await drainPendingLearningSessions({
    identity, store: createStore(), indexedDBImpl: indexedDB, now,
    sendEvent: async () => { throw Object.assign(new Error('invalid'), { code: 'functions/invalid-argument' }); }
  });
  assert.deepEqual(result, { accepted: 0, rejected: 1, pending: 0 });
  const db = await openProgressOutbox(indexedDB);
  const record = await getOutboxEvent(db, event.eventId);
  db.close();
  assert.equal(record.status, 'rejected');
  assert.equal(record.lastErrorCode, 'functions/invalid-argument');
});

test('unverified or mismatched parent sessions cannot drain events', async () => {
  await seededOutbox();
  await assert.rejects(drainPendingLearningSessions({
    identity: { ...identity, emailVerified: false },
    store: createStore(), indexedDBImpl: indexedDB, now,
    sendEvent: async () => ({ status: 'accepted' })
  }), /verified parent session/);
});

test('retry budget exhaustion moves an event to rejected instead of leaving it permanently pending', async () => {
  const event = await seededOutbox();
  let current = now;
  let result;
  for (let attempt = 1; attempt <= MAX_DELIVERY_ATTEMPTS; attempt += 1) {
    result = await drainPendingLearningSessions({
      identity, store: createStore(), indexedDBImpl: indexedDB, now: current,
      sendEvent: async () => { throw Object.assign(new Error('offline'), { code: 'functions/unavailable' }); }
    });
    if (attempt < MAX_DELIVERY_ATTEMPTS) {
      current += getRetryDelayMs(attempt);
    }
  }
  assert.deepEqual(result, { accepted: 0, rejected: 1, pending: 0 });
  const db = await openProgressOutbox(indexedDB);
  const record = await getOutboxEvent(db, event.eventId);
  db.close();
  assert.equal(record.status, 'rejected');
  assert.equal(record.lastErrorCode, 'MAX_ATTEMPTS_EXCEEDED');
  assert.equal(record.attemptCount, MAX_DELIVERY_ATTEMPTS);
});

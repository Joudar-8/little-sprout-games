import assert from 'node:assert/strict';
import {
  createLearningSessionEvent,
  validateLearningSessionEvent,
  openProgressOutbox,
  enqueueLearningSession,
  listPendingLearningSessions,
  updateOutboxStatus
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

const normalized = validateLearningSessionEvent(valid, now);
assert.equal(normalized.completedAt, valid.completedAt);
assert.equal(Object.isFrozen(normalized), true);
assert.throws(() => validateLearningSessionEvent({ ...valid, parentUid: '' }, now), /registered parent UID/);
assert.throws(() => validateLearningSessionEvent({ ...valid, childId: '../other' }, now), /child profile ID/);
assert.throws(() => validateLearningSessionEvent({ ...valid, eventId: 'not-a-uuid' }, now), /UUID v4/);
assert.throws(() => validateLearningSessionEvent({ ...valid, starsEarned: 4 }, now), /stars value/);
assert.throws(() => validateLearningSessionEvent({ ...valid, durationSeconds: 3601 }, now), /duration/);
assert.throws(() => validateLearningSessionEvent({ ...valid, learningLevel: 4 }, now), /learning level/);
assert.throws(() => validateLearningSessionEvent({ ...valid, completedAt: '2020-01-01T00:00:00.000Z' }, now), /time window/);
assert.throws(() => validateLearningSessionEvent({ ...valid, extraPersonalData: 'child name' }, now), /schema|/);

const originalCrypto = globalThis.crypto;
globalThis.crypto = { randomUUID: () => '123e4567-e89b-42d3-a456-426614174001' };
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
assert.equal(generated.eventId, '123e4567-e89b-42d3-a456-426614174001');
globalThis.crypto = originalCrypto;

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
assert.match(source, /record\.status === 'pending'/);
assert.match(source, /status === 'in_flight'/);
assert.match(source, /status === 'accepted'/);
assert.match(source, /status === 'rejected'/);
assert.match(source, /MAX_EVENT_DURATION_SECONDS/);
assert.match(source, /MAX_TIMESTAMP_SKEW_MS/);

await assert.rejects(() => openProgressOutbox(null), /IndexedDB is unavailable/);
console.log('Progress outbox event validation and contract tests passed.');

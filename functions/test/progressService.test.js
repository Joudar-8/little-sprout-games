import test from 'node:test';
import assert from 'node:assert/strict';
import { GAME_META, SIGNATURE_GAMES } from '../../src/gameCatalogMeta.js';
import {
  createProgressService,
  ProgressError,
  validateLearningSession,
  supportedGameCategories
} from '../src/progressService.js';

const NOW = Date.parse('2026-12-30T00:00:00.000Z');
const EVENT = Object.freeze({
  schemaVersion: 1,
  eventId: '123e4567-e89b-42d3-a456-426614174000',
  childId: 'child_abc',
  gameId: 5,
  categoryId: 'math',
  learningLevel: 2,
  starsEarned: 3,
  durationSeconds: 95,
  completedAt: '2026-12-30T00:00:00.000Z'
});

function createFakeDb({ childExists = true } = {}) {
  const documents = new Map();
  documents.set('parents/parent_1', { email: 'parent@example.test' });
  if (childExists) documents.set('parents/parent_1/children/child_abc', { nickname: 'hidden-from-event' });
  const db = {
    documents,
    doc(path) { return { path }; },
    async runTransaction(callback) {
      const writes = [];
      const transaction = {
        async get(ref) {
          const value = documents.get(ref.path);
          return { exists: value !== undefined, data: () => value };
        },
        create(ref, value) { writes.push({ type: 'create', path: ref.path, value }); },
        set(ref, value) { writes.push({ type: 'set', path: ref.path, value }); }
      };
      const result = await callback(transaction);
      for (const write of writes) {
        if (write.type === 'create' && documents.has(write.path)) {
          const error = new Error('already exists'); error.code = 'already-exists'; throw error;
        }
        documents.set(write.path, write.value);
      }
      return result;
    }
  };
  return db;
}

test('server category allowlist exactly matches the app 36-game catalog', () => {
  const appCategories = {
    ...Object.fromEntries(Object.entries(GAME_META).map(([id, meta]) => [id, meta.category])),
    ...Object.fromEntries(SIGNATURE_GAMES.map((game) => [game.id, game.category]))
  };
  assert.equal(Object.keys(appCategories).length, 36);
  assert.deepEqual(
    Object.fromEntries(Object.entries(supportedGameCategories).map(([id, category]) => [id, category])),
    Object.fromEntries(Object.entries(appCategories).map(([id, category]) => [id, category]))
  );
  assert.equal(supportedGameCategories[5], 'math');
  assert.equal(supportedGameCategories[35], 'sel');
});

test('validator rejects category tampering and extra personal data', () => {
  assert.throws(() => validateLearningSession({ ...EVENT, categoryId: 'science' }, NOW), {
    code: 'invalid-argument'
  });
  assert.throws(() => validateLearningSession({ ...EVENT, childName: 'not allowed' }, NOW), {
    code: 'invalid-argument'
  });
});

test('acceptance creates one receipt and atomically updates daily and game aggregates', async () => {
  const db = createFakeDb();
  const submit = createProgressService({ db, now: () => NOW, serverTimestamp: () => 'SERVER_TIME' });
  const result = await submit('parent_1', EVENT);
  assert.deepEqual(result, { status: 'accepted', eventId: EVENT.eventId });
  const prefix = 'parents/parent_1/children/child_abc/';
  const receipt = db.documents.get(prefix + 'sessions/' + EVENT.eventId);
  assert.equal(receipt.payloadDigest.length, 64);
  assert.equal(receipt.acceptedAt, 'SERVER_TIME');
  assert.equal('nickname' in receipt, false);
  const daily = db.documents.get(prefix + 'dailyActivity/2026-12-30');
  assert.equal(daily.sessionsCompleted, 1);
  assert.equal(daily.starsEarned, 3);
  assert.equal(daily.categoryCounts.math, 1);
  const game = db.documents.get(prefix + 'gameProgress/5');
  assert.equal(game.sessionsCompleted, 1);
  assert.equal(game.totalDurationSeconds, 95);
});

test('same event and payload is idempotent and does not increment aggregates', async () => {
  const db = createFakeDb();
  const submit = createProgressService({ db, now: () => NOW });
  assert.equal((await submit('parent_1', EVENT)).status, 'accepted');
  assert.equal((await submit('parent_1', EVENT)).status, 'already_accepted');
  assert.equal(db.documents.get('parents/parent_1/children/child_abc/dailyActivity/2026-12-30').sessionsCompleted, 1);
});

test('reusing event ID with changed payload is rejected without writes', async () => {
  const db = createFakeDb();
  const submit = createProgressService({ db, now: () => NOW });
  await submit('parent_1', EVENT);
  await assert.rejects(submit('parent_1', { ...EVENT, starsEarned: 2 }), (error) => {
    assert.ok(error instanceof ProgressError);
    assert.equal(error.code, 'already-exists');
    return true;
  });
  assert.equal(db.documents.get('parents/parent_1/children/child_abc/dailyActivity/2026-12-30').sessionsCompleted, 1);
});

test('a child outside the authenticated parent path is not accepted', async () => {
  const db = createFakeDb({ childExists: false });
  const submit = createProgressService({ db, now: () => NOW });
  await assert.rejects(submit('parent_1', EVENT), { code: 'permission-denied' });
  assert.equal(db.documents.size, 1);
});

test('invalid game, stars, duration, and stale timestamps are rejected', async () => {
  const db = createFakeDb();
  const submit = createProgressService({ db, now: () => NOW });
  for (const event of [
    { ...EVENT, gameId: 99 },
    { ...EVENT, starsEarned: 4 },
    { ...EVENT, durationSeconds: 3601 },
    { ...EVENT, completedAt: '2020-01-01T00:00:00.000Z' }
  ]) {
    await assert.rejects(submit('parent_1', event), { code: 'invalid-argument' });
  }
  assert.equal(db.documents.size, 2); // Parent and child fixtures; invalid events add nothing.
});


test('progress writes are rejected after the parent deletion lock is set', async () => {
  const db = createFakeDb();
  db.documents.set('parents/parent_1', {
    email: 'parent@example.test',
    deletionStatus: 'REQUESTED',
    deletionRequestId: 'request-123'
  });
  const submit = createProgressService({ db, now: () => NOW });
  await assert.rejects(submit('parent_1', EVENT), {
    code: 'failed-precondition',
    message: 'This parent account is locked for deletion.'
  });
  assert.equal([...db.documents.keys()].some(path => path.includes('/sessions/')), false);
});

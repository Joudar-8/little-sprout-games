import assert from 'node:assert/strict';
import { indexedDB } from 'fake-indexeddb';
import {
  persistRegisteredGameCompletion,
  recoverRegisteredGameCompletions
} from '../src/progressCompletion.js';
import { getOutboxEvent } from '../src/progressOutbox.js';

const identity = { uid: 'parent_123', emailVerified: true };
const child = {
  child_id: 'child_123',
  parent_id: identity.uid,
  age_level: 2,
  cloud_synced: true
};
const parent = { parent_id: identity.uid, account_status: 'registered' };
const progress = [];
const store = {
  firebaseAuthenticated: true,
  getParent: () => parent,
  getChildren: () => [child],
  recordGameCompletion(input) {
    const existing = progress.find((entry) => entry.eventId === input.eventId);
    if (existing) return { status: 'already_applied', eventId: input.eventId };
    progress.push({ ...input, eventId: input.eventId });
    return { status: 'applied', eventId: input.eventId };
  }
};
const game = { id: 8, category: 'early mathematics' };
const now = Date.parse('2026-12-30T00:00:00.000Z');

const saved = await persistRegisteredGameCompletion({
  identity, store, child, game, durationSeconds: 72,
  indexedDBImpl: indexedDB, now
});
assert.equal(saved.status, 'saved_locally_pending_cloud_sync');
assert.equal(progress.length, 1);
assert.equal(progress[0].category, 'early_mathematics');

const db = await (await import('../src/progressOutbox.js')).openProgressOutbox(indexedDB);
try {
  const queued = await getOutboxEvent(db, saved.eventId);
  assert.equal(queued.status, 'pending');
  assert.ok(queued.localAppliedAt);
} finally {
  db.close();
}

const recoveryChild = { ...child, child_id: 'child_recovery' };
const recoveryStore = {
  ...store,
  getChildren: () => [recoveryChild],
  recordGameCompletion(input) {
    const existing = progress.find((entry) => entry.eventId === input.eventId);
    if (existing) return { status: 'already_applied', eventId: input.eventId };
    progress.push({ ...input, eventId: input.eventId });
    return { status: 'applied', eventId: input.eventId };
  }
};
const interrupted = await persistRegisteredGameCompletion({
  identity, store: recoveryStore, child: recoveryChild,
  game: { id: 9, category: 'logic and puzzles' },
  durationSeconds: 43, indexedDBImpl: indexedDB, now
});

// Remove only the local projection marker to model termination after enqueue.
const recoveryDb = await (await import('../src/progressOutbox.js')).openProgressOutbox(indexedDB);
try {
  await new Promise((resolve, reject) => {
    const tx = recoveryDb.transaction('sessionOutbox', 'readwrite');
    const req = tx.objectStore('sessionOutbox').get(interrupted.eventId);
    req.onsuccess = () => {
      const record = req.result;
      record.localAppliedAt = null;
      tx.objectStore('sessionOutbox').put(record);
    };
    req.onerror = () => reject(req.error);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
} finally {
  recoveryDb.close();
}
const recovered = await recoverRegisteredGameCompletions({
  identity, store: recoveryStore, indexedDBImpl: indexedDB
});
assert.equal(recovered.applied, 1);
assert.equal(recovered.retained, 0);
assert.equal(progress.filter((entry) => entry.eventId === interrupted.eventId).length, 1);

await assert.rejects(() => persistRegisteredGameCompletion({
  identity: { ...identity, emailVerified: false }, store, child, game,
  durationSeconds: 20, indexedDBImpl: indexedDB, now
}), /verified Firebase parent session/);
await assert.rejects(() => persistRegisteredGameCompletion({
  identity, store, child: { ...child, cloud_synced: false }, game,
  durationSeconds: 20, indexedDBImpl: indexedDB, now
}), /not confirmed/);

indexedDB.deleteDatabase('montisprout_sync_v1');
console.log('Registered game completion persistence and recovery tests passed.');

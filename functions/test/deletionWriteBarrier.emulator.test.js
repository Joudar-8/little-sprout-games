import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID, createHash } from 'node:crypto';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { createFirestoreDeletionGate } from '../src/accountDeletionRequestService.js';
import { createProgressService } from '../src/progressService.js';
import { createGuestMigrationService } from '../src/guestMigrationService.js';

const emulatorAvailable = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const now = Date.parse('2026-12-30T12:00:00.000Z');
const canonical = value => Array.isArray(value) ? value.map(canonical) : value && typeof value === 'object' ? Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])])) : value;\nconst hash = value => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');

test('Firestore emulator: deletion lock serializes against concurrent progress writes', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({ projectId: 'demo-montisprout-dev' }, 'deletion-progress-race-test');
  const db = getFirestore(app);
  const uid = 'emulator_deletion_progress_race';
  const event = {
    schemaVersion: 1, eventId: '123e4567-e89b-42d3-a456-426614174001',
    childId: 'race_child', gameId: 5, categoryId: 'math', learningLevel: 1,
    starsEarned: 1, durationSeconds: 30, completedAt: new Date(now).toISOString()
  };
  const gate = createFirestoreDeletionGate({ db, serverTimestamp: () => FieldValue.serverTimestamp() });
  const submit = createProgressService({ db, now: () => now, serverTimestamp: () => FieldValue.serverTimestamp() });
  try {
    await db.doc(`parents/${uid}`).set({ email: 'parent@example.test', schemaVersion: 1 });
    await db.doc(`parents/${uid}/children/race_child`).set({ nickname: 'Sprout', schemaVersion: 1 });
    const results = await Promise.allSettled([
      submit(uid, event),
      gate.lock({ uid, requestId: 'delete-race-1', requestedAt: new Date(now).toISOString() })
    ]);
    const lock = await db.doc(`parents/${uid}`).get();
    assert.equal(lock.data().deletionStatus, 'REQUESTED');
    assert.equal(lock.data().deletionRequestId, 'delete-race-1');
    const firstSession = await db.doc(`parents/${uid}/children/race_child/sessions/${event.eventId}`).get();
    const progressResult = results[0];
    if (progressResult.status === 'fulfilled') {
      assert.equal(progressResult.value.status, 'accepted');
      assert.equal(firstSession.exists, true);
    } else {
      assert.equal(progressResult.reason.code, 'failed-precondition');
      assert.equal(firstSession.exists, false);
    }
    await assert.rejects(submit(uid, { ...event, eventId: randomUUID() }), {
      code: 'failed-precondition'
    });
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});

test('Firestore emulator: deletion lock serializes against concurrent guest migration begin', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({ projectId: 'demo-montisprout-dev' }, 'deletion-migration-race-test');
  const db = getFirestore(app);
  const uid = 'emulator_deletion_migration_race';
  const migrationId = '123e4567-e89b-42d3-a456-426614174002';
  const payload = {
    schema_version: 1, migration_id: migrationId,
    children: [], sessions: [], game_progress: [], beyond_screen: []
  };
  const gate = createFirestoreDeletionGate({ db, serverTimestamp: () => FieldValue.serverTimestamp() });
  const migration = createGuestMigrationService({ db, serverTimestamp: () => FieldValue.serverTimestamp() });
  try {
    await db.doc(`parents/${uid}`).set({ email: 'parent@example.test', schemaVersion: 1 });
    const results = await Promise.allSettled([
      migration.begin(uid, {
        migrationId, payloadDigest: hash(payload), expectedChunks: 0,
        counts: { children: 0, sessions: 0, game_progress: 0, beyond_screen: 0 }
      }),
      gate.lock({ uid, requestId: 'delete-migration-race-1', requestedAt: new Date(now).toISOString() })
    ]);
    const parent = await db.doc(`parents/${uid}`).get();
    assert.equal(parent.data().deletionStatus, 'REQUESTED');
    const beginResult = results[0];
    if (beginResult.status === 'rejected') {
      assert.equal(beginResult.reason.code, 'failed-precondition');
    } else {
      assert.equal(beginResult.value.status, 'IN_PROGRESS');
    }
    await assert.rejects(migration.begin(uid, {
      migrationId: '123e4567-e89b-42d3-a456-426614174003',
      payloadDigest: hash({ ...payload, migration_id: '123e4567-e89b-42d3-a456-426614174003' }),
      expectedChunks: 0,
      counts: { children: 0, sessions: 0, game_progress: 0, beyond_screen: 0 }
    }), { code: 'failed-precondition' });
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});

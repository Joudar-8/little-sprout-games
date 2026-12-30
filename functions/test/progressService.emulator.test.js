import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { createProgressService } from '../src/progressService.js';

const emulatorAvailable = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

test('Firestore emulator: receipt and aggregate updates are transactional and idempotent', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({ projectId: 'demo-montisprout-dev' }, 'progress-emulator-test');
  const db = getFirestore(app);
  const parentUid = 'emulator_parent_progress_test';
  const childId = 'emulator_child_progress_test';
  const root = `parents/${parentUid}/children/${childId}`;
  const parentRef = db.doc(`parents/${parentUid}`);
  const childRef = db.doc(root);
  await parentRef.set({
    email: 'progress-emulator@example.invalid',
    displayName: 'Progress emulator test',
    deletionStatus: 'ACTIVE',
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
    schemaVersion: 1
  });
  await childRef.set({
    nickname: 'Test child', ageLevel: 1, interfaceLanguage: 'en-US',
    learningLanguage: 'en-US', audioLanguage: 'en-US', schemaVersion: 1
  });
  const now = Date.now();
  const event = {
    schemaVersion: 1,
    eventId: '123e4567-e89b-42d3-a456-426614174000',
    childId,
    gameId: 5,
    categoryId: 'math',
    learningLevel: 1,
    starsEarned: 2,
    durationSeconds: 42,
    completedAt: new Date(now).toISOString()
  };
  const submit = createProgressService({
    db,
    now: () => now,
    serverTimestamp: () => FieldValue.serverTimestamp()
  });
  try {
    assert.equal((await submit(parentUid, event)).status, 'accepted');
    assert.equal((await submit(parentUid, event)).status, 'already_accepted');
    const receipt = await db.doc(`${root}/sessions/${event.eventId}`).get();
    const daily = await db.doc(`${root}/dailyActivity/${event.completedAt.slice(0, 10)}`).get();
    const game = await db.doc(`${root}/gameProgress/5`).get();
    assert.equal(receipt.exists, true);
    assert.equal(receipt.data().payloadDigest.length, 64);
    assert.equal(daily.data().sessionsCompleted, 1);
    assert.equal(daily.data().starsEarned, 2);
    assert.equal(game.data().sessionsCompleted, 1);
    await assert.rejects(submit(parentUid, { ...event, starsEarned: 1 }), {
      code: 'already-exists'
    });
    assert.equal((await db.doc(`${root}/dailyActivity/${event.completedAt.slice(0, 10)}`).get()).data().sessionsCompleted, 1);
  } finally {
    await db.recursiveDelete(db.doc(`parents/${parentUid}`));
    await deleteApp(app);
  }
});

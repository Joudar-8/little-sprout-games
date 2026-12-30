import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { createFirestoreAccountPurger } from '../src/firestoreAccountPurger.js';

const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;

test('recursive account purger removes parent and all known and future nested collections', {
  skip: !emulatorHost
}, async () => {
  const app = initializeApp({ projectId: 'demo-montisprout-dev' }, `purger-test-${process.pid}`);
  const db = getFirestore(app);
  const uid = `purger_test_${process.pid}`;
  const parent = db.doc(`parents/${uid}`);
  const fixtures = [
    parent,
    parent.collection('children').doc('child-a'),
    parent.collection('children').doc('child-a').collection('sessions').doc('event-a'),
    parent.collection('children').doc('child-a').collection('dailyActivity').doc('2026-12-30'),
    parent.collection('children').doc('child-a').collection('gameProgress').doc('1'),
    parent.collection('children').doc('child-a').collection('beyondScreen').doc('activity-a'),
    parent.collection('children').doc('child-a').collection('storyProgress').doc('story-a'),
    parent.collection('migrationReceipts').doc('migration-a'),
    parent.collection('migrationReceipts').doc('migration-a').collection('chunks').doc('0'),
    parent.collection('migrationReceipts').doc('migration-a').collection('records').doc('record-a'),
    parent.collection('entitlements').doc('entitlement-a'),
    parent.collection('futureCollection').doc('future-a').collection('nested').doc('nested-a')
  ];

  try {
    const batch = db.batch();
    for (const ref of fixtures) batch.set(ref, { fixture: true });
    await batch.commit();

    const purger = createFirestoreAccountPurger(db);
    await purger.purgeParentTree(uid);
    assert.equal(await purger.verifyParentTreeAbsent(uid), true);
    for (const ref of fixtures) {
      assert.equal((await ref.get()).exists, false, `Expected ${ref.path} to be deleted`);
    }

    // Re-running the purge is safe and remains verifiably complete.
    await purger.purgeParentTree(uid);
    assert.equal(await purger.verifyParentTreeAbsent(uid), true);
  } finally {
    await db.recursiveDelete(parent);
    await deleteApp(app);
  }
});

test('rejects malformed parent UIDs before constructing a Firestore path', async () => {
  const db = { doc() { throw new Error('must not be called'); }, recursiveDelete() {} };
  const purger = createFirestoreAccountPurger(db);
  await assert.rejects(purger.verifyParentTreeAbsent('../other'), /valid parent UID/i);
});

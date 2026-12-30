import test from 'node:test';
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const projectId = 'demo-montisprout-dev';
const authHost = '127.0.0.1:9099';
const firestoreHost = '127.0.0.1:8080';
const functionsBase = 'http://127.0.0.1:5001';
const region = 'europe-west1';
const password = 'Passw0rd!Test';

process.env.FIREBASE_AUTH_EMULATOR_HOST = authHost;
process.env.FIRESTORE_EMULATOR_HOST = firestoreHost;

async function signIn(email) {
  const response = await fetch(`http://${authHost}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=fake-api-key`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password, returnSecureToken: true })
  });
  const body = await response.json();
  assert.equal(response.ok, true, `Auth emulator sign-in failed: ${JSON.stringify(body)}`);
  assert.equal(typeof body.idToken, 'string');
  return body.idToken;
}

async function invoke(name, token) {
  const response = await fetch(`${functionsBase}/${projectId}/${region}/${name}`, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      ...(token ? { authorization: `Bearer ${token}` } : {})
    },
    body: JSON.stringify({ data: {} })
  });
  return { status: response.status, body: await response.json() };
}

test('Functions emulator: callable enforces parent authentication and verified email', async () => {
  const app = initializeApp({ projectId }, 'callable-emulator-integration');
  const auth = getAuth(app);
  const db = getFirestore(app);
  const verifiedUid = 'callable_verified_parent_test';
  const unverifiedUid = 'callable_unverified_parent_test';
  const verifiedEmail = 'callable-verified@example.test';
  const unverifiedEmail = 'callable-unverified@example.test';

  try {
    for (const uid of [verifiedUid, unverifiedUid]) {
      try { await auth.deleteUser(uid); } catch (error) {
        if (error.code !== 'auth/user-not-found') throw error;
      }
    }
    await auth.createUser({ uid: verifiedUid, email: verifiedEmail, password, emailVerified: true });
    await auth.createUser({ uid: unverifiedUid, email: unverifiedEmail, password, emailVerified: false });
    await db.doc(`parents/${verifiedUid}`).set({ email: verifiedEmail, schemaVersion: 1 });

    const callableNames = [
      'submitLearningSession',
      'getGuestMigrationStatus',
      'beginGuestMigration',
      'submitGuestMigrationChunk',
      'finalizeGuestMigration',
      'requestParentAccountDeletion'
    ];

    const unverifiedToken = await signIn(unverifiedEmail);
    for (const callableName of callableNames) {
      const unauthenticated = await invoke(callableName, null);
      assert.equal(unauthenticated.body?.error?.status, 'UNAUTHENTICATED',
        `Expected ${callableName} to reject unauthenticated requests, got ${JSON.stringify(unauthenticated)}`);

      const unverified = await invoke(callableName, unverifiedToken);
      assert.equal(unverified.body?.error?.status, 'PERMISSION_DENIED',
        `Expected ${callableName} to reject unverified email, got ${JSON.stringify(unverified)}`);
    }

    const verifiedToken = await signIn(verifiedEmail);
    const verified = await invoke('getGuestMigrationStatus', verifiedToken);
    assert.equal(verified.status, 200, JSON.stringify(verified.body));
    assert.deepEqual(verified.body?.result, { status: 'NONE' });

    const deletionRequest = await invoke('requestParentAccountDeletion', verifiedToken);
    assert.equal(deletionRequest.body?.error?.status, 'FAILED_PRECONDITION',
      `Deletion request must fail closed until separate storage buckets are configured: ${JSON.stringify(deletionRequest)}`);
  } finally {
    await db.recursiveDelete(db.doc(`parents/${verifiedUid}`));
    for (const uid of [verifiedUid, unverifiedUid]) {
      try { await auth.deleteUser(uid); } catch (error) {
        if (error.code !== 'auth/user-not-found') throw error;
      }
    }
    await deleteApp(app);
  }
});

import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment
} from '@firebase/rules-unit-testing';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc
} from 'firebase/firestore';

const rules = await readFile(new URL('../firestore.rules', import.meta.url), 'utf8');
const env = await initializeTestEnvironment({
  projectId: 'demo-montisprout-dev',
  firestore: { rules }
});

const parentA = env.authenticatedContext('parent-a', {
  email: 'parent-a@example.com',
  email_verified: true
}).firestore();
const parentB = env.authenticatedContext('parent-b', {
  email: 'parent-b@example.com',
  email_verified: true
}).firestore();
const unverified = env.authenticatedContext('parent-unverified', {
  email: 'unverified@example.com',
  email_verified: false
}).firestore();
const anonymous = env.unauthenticatedContext().firestore();

const parentDocument = (email) => ({
  email,
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  schemaVersion: 1
});
const childDocument = (overrides = {}) => ({
  nickname: 'Sprout',
  ageLevel: 1,
  interfaceLanguage: 'en-US',
  learningLanguage: 'en-US',
  audioLanguage: 'en-US',
  createdAt: Timestamp.now(),
  updatedAt: Timestamp.now(),
  schemaVersion: 1,
  ...overrides
});

try {
  await assertFails(getDoc(doc(anonymous, 'parents/parent-a')),
    'Unauthenticated parent reads must fail');
  await assertFails(setDoc(doc(unverified, 'parents/parent-unverified'), parentDocument('unverified@example.com')),
    'Unverified accounts must not create parent records');

  await assertSucceeds(setDoc(doc(parentA, 'parents/parent-a'), parentDocument('parent-a@example.com')),
    'Verified parent may create their own parent document');
  await assertSucceeds(setDoc(doc(parentB, 'parents/parent-b'), parentDocument('parent-b@example.com')),
    'Second verified parent may create their own parent document');

  await assertFails(getDoc(doc(parentA, 'parents/parent-b')),
    'Parent A must not read Parent B');
  await assertFails(setDoc(doc(parentA, 'parents/parent-b'), parentDocument('parent-b@example.com')),
    'Parent A must not create or overwrite Parent B');
  await assertFails(updateDoc(doc(parentA, 'parents/parent-a'), {
    email: 'attacker@example.com',
    updatedAt: Timestamp.now()
  }), 'Parent email identity must be immutable');
  await assertSucceeds(updateDoc(doc(parentA, 'parents/parent-a'), {
    displayName: 'Parent A',
    updatedAt: Timestamp.now()
  }), 'Parent may update the allowlisted display name');

  await assertSucceeds(setDoc(
    doc(parentA, 'parents/parent-a/children/child-a'),
    childDocument()
  ), 'Parent may create a valid child profile under their own tenant');
  await assertSucceeds(getDoc(doc(parentA, 'parents/parent-a/children/child-a')),
    'Parent may read their own child');
  await assertSucceeds(getDocs(collection(parentA, 'parents/parent-a/children')),
    'Parent may list their own child profiles');
  await assertSucceeds(updateDoc(doc(parentA, 'parents/parent-a/children/child-a'), {
    nickname: 'Updated Sprout',
    ageLevel: 2,
    updatedAt: Timestamp.now()
  }), 'Parent may update allowlisted child profile fields');
  await assertFails(updateDoc(doc(parentA, 'parents/parent-a/children/child-a'), {
    createdAt: Timestamp.fromMillis(1),
    updatedAt: Timestamp.now()
  }), 'Child creation timestamp must be immutable');
  await assertFails(updateDoc(doc(parentA, 'parents/parent-a/children/child-a'), {
    schemaVersion: 2,
    updatedAt: Timestamp.now()
  }), 'Child schema version must be immutable');
  await assertFails(getDoc(doc(parentB, 'parents/parent-a/children/child-a')),
    'Parent B must not read Parent A child data');
  await assertFails(getDocs(collection(parentB, 'parents/parent-a/children')),
    'Parent B must not list Parent A child data');
  await assertFails(setDoc(
    doc(parentA, 'parents/parent-a/children/child-bad-age'),
    childDocument({ ageLevel: 4 })
  ), 'Child age level must be constrained to 1–3');
  await assertFails(setDoc(
    doc(parentA, 'parents/parent-a/children/child-bad-language'),
    childDocument({ learningLanguage: 'xx-XX' })
  ), 'Child language must be in the supported locale allowlist');
  await assertFails(setDoc(
    doc(parentA, 'parents/parent-a/children/child-extra-field'),
    childDocument({ birthDate: '2019-01-01' })
  ), 'Unnecessary or unknown child fields must be rejected');
  await assertFails(updateDoc(doc(parentA, 'parents/parent-a/children/child-a'), {
    parentId: 'parent-b',
    updatedAt: Timestamp.now()
  }), 'Child ownership must not be reassigned');
  await assertFails(deleteDoc(doc(parentA, 'parents/parent-a/children/child-a')),
    'Child deletion must use a trusted cascade workflow');

  // Simulate the Admin-SDK deletion request lock, then verify client writes
  // are denied for both the parent document and child collection.
  await env.withSecurityRulesDisabled(async (context) => {
    await updateDoc(doc(context.firestore(), 'parents/parent-a'), {
      deletionStatus: 'REQUESTED',
      deletionRequestId: 'delete-request-test'
    });
  });
  await assertFails(updateDoc(doc(parentA, 'parents/parent-a'), {
    displayName: 'Should be blocked',
    updatedAt: Timestamp.now()
  }), 'Parent profile updates must be blocked after deletion is requested');
  await assertFails(updateDoc(doc(parentA, 'parents/parent-a/children/child-a'), {
    nickname: 'Should be blocked',
    updatedAt: Timestamp.now()
  }), 'Child profile updates must be blocked after deletion is requested');
  await assertFails(setDoc(doc(parentA, 'parents/parent-a/children/child-after-delete'), childDocument()),
    'New child profiles must be blocked after deletion is requested');

  await assertFails(setDoc(doc(parentA, 'parents/parent-a/entitlements/forged'), {
    gameId: 99,
    languageCode: 'en-US'
  }), 'Clients must not forge paid entitlements');
  await assertFails(setDoc(doc(parentA, 'parents/parent-a/migrationReceipts/forged'), {
    migrationId: 'fake',
    completed: true
  }), 'Clients must not forge migration receipts');
  await assertFails(setDoc(doc(parentA, 'parents/parent-a/children/child-a/gameProgress/game-1'), {
    stars: 999,
    completionStatus: 'completed'
  }), 'Progress aggregation writes must remain server-controlled');
  await assertFails(setDoc(doc(parentA, 'parents/parent-a/children/child-a/sessions/session-1'), {
    sessionId: 'session-1',
    stars: 999
  }), 'Clients must not directly accept or replay session events');
  await assertFails(setDoc(doc(parentA, 'purchaseRecords/forged-purchase'), {
    parentId: 'parent-a',
    verified: true
  }), 'Purchase verification records must be server-only');
  await assertFails(setDoc(doc(parentA, 'deletionRequests/parent-a'), {
    state: 'COMPLETED'
  }), 'Account deletion state must be server-only');

  await env.withSecurityRulesDisabled(async (context) => {
    await setDoc(doc(context.firestore(), 'parents/parent-a/entitlements/server-owned'), {
      source: 'verified-server'
    });
  });
  await assertSucceeds(getDoc(doc(parentA, 'parents/parent-a/entitlements/server-owned')),
    'Parent may read their own server-created entitlement');
  await assertFails(getDoc(doc(parentB, 'parents/parent-a/entitlements/server-owned')),
    'Other parents may not read another tenant entitlement');

  // The permanent tombstone is outside the recursively purged parent tree.
  // Even if the parent document has been deleted, the same still-authenticated
  // UID must not be able to recreate it.
  await env.withSecurityRulesDisabled(async (context) => {
    await deleteDoc(doc(context.firestore(), 'parents/parent-a'));
    await setDoc(doc(context.firestore(), 'deletionRequests/parent-a'), {
      requestId: 'delete-request-test',
      status: 'REQUESTED',
      schemaVersion: 1
    });
  });
  await assertFails(setDoc(doc(parentA, 'parents/parent-a'), parentDocument('parent-a@example.com')),
    'A parent profile must not be recreated after a durable deletion tombstone exists');

  console.log('Firestore security rules emulator tests passed.');
} finally {
  await env.cleanup();
}

import assert from 'node:assert/strict';

const values = new Map();
const legacyDb = {
  version: 2,
  entryCompleted: false,
  parentAccount: null,
  guestParentAccount: null,
  registeredAccounts: [{ parent_id: 'legacy-parent', email: 'old@example.com', password_hash: 'reversible-base64-secret' }],
  activeChildId: null,
  childProfiles: [],
  gameProgress: [],
  learningHistory: [],
  beyondScreenCompleted: {},
  purchases: [],
  entitlements: [],
  updatedAt: new Date().toISOString()
};
values.set('montisprout_db_v2', JSON.stringify(legacyDb));
globalThis.localStorage = {
  getItem(key) { return values.has(key) ? values.get(key) : null; },
  setItem(key, value) { values.set(key, String(value)); },
  removeItem(key) { values.delete(key); }
};

const { store } = await import('../src/store.js');
assert.equal(store.db.registeredAccounts[0].password_hash, undefined,
  'Legacy reversible password encodings must be scrubbed on load');

store.continueAsGuest('en-US');
const guestParentId = store.getParent().parent_id;
const guestChild = store.getActiveChild();
assert.ok(guestChild, 'Guest should have a local child profile');

store.setFirebaseParent({
  uid: 'firebase-parent-uid',
  email: 'parent@example.com',
  emailVerified: false
}, { termsAcceptedAt: new Date().toISOString() });

const acceptedAt = store.getParent().terms_accepted_at;
assert.equal(store.db.guestParentAccount.parent_id, guestParentId,
  'Guest identity must be retained separately after parent registration');
assert.equal(guestChild.parent_id, guestParentId,
  'Guest child data must not be silently reassigned to the new parent');
assert.equal(store.getChildren().length, 0,
  'New Firebase parent must not inherit guest profiles without explicit migration consent');
assert.equal(store.isEntryCompleted(), false,
  'An unverified Firebase parent must not enter the learning hub');

store.setFirebaseAuthState({ uid: 'firebase-parent-uid', emailVerified: true });
assert.equal(store.getParent().terms_accepted_at, acceptedAt,
  'Terms acceptance timestamp must survive later Firebase sign-in');
assert.equal(store.firebaseAuthenticated, true,
  'Matching verified Firebase identity should unlock the parent session');
const parentChild = store.createChildProfile({ nickname: 'New Sprout', age_level: 1, interface_language: 'en-US' });
assert.equal(store.getChildren().length, 0,
  'New registered child profiles must remain hidden until Firestore confirms persistence');
store.markChildCloudSynced(parentChild.child_id);
assert.equal(store.getChildren().length, 1,
  'A registered child becomes visible only after a successful cloud save');

parentChild.stars = 7;
store.mergeCloudChildProfiles('firebase-parent-uid', [{
  child_id: parentChild.child_id,
  parent_id: 'firebase-parent-uid',
  nickname: 'Cloud Sprout',
  age_level: 2,
  unlocked_levels: [1, 2],
  interface_language: 'en-US',
  learning_language: 'en-GB',
  audio_language: 'en-GB',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
  cloud_synced: true
}]);
assert.equal(store.getActiveChild().nickname, 'Cloud Sprout',
  'Cloud profile metadata must replace stale local profile metadata');
assert.equal(store.getActiveChild().stars, 7,
  'Profile refresh must preserve local-only learning progress until its separate sync phase');

// A retried completion event must be idempotent across local projection replay.
const completionEvent = {
  childId: parentChild.child_id,
  gameId: 7,
  category: 'early_mathematics',
  level: 2,
  starsEarned: 3,
  durationSeconds: 95,
  eventId: '123e4567-e89b-42d3-a456-426614174000',
  completedAt: '2026-12-30T00:00:00.000Z'
};
const trackedChild = store.db.childProfiles.find((item) => item.child_id === parentChild.child_id);
const beforeStars = trackedChild.stars || 0;
const beforeHistory = store.db.learningHistory.length;
const beforeProgress = store.db.gameProgress.find((p) => p.child_id === parentChild.child_id && p.game_id === 7);
const beforePlayCount = beforeProgress?.play_count || 0;
assert.deepEqual(store.recordGameCompletion(completionEvent), {
  status: 'applied', eventId: completionEvent.eventId
});
assert.deepEqual(store.recordGameCompletion(completionEvent), {
  status: 'already_applied', eventId: completionEvent.eventId
});
assert.equal(trackedChild.stars, beforeStars + 3, 'A duplicate event must not award stars twice');
assert.equal(store.db.learningHistory.length, beforeHistory + 1, 'A duplicate event must not add history twice');
const afterProgress = store.db.gameProgress.find((p) => p.child_id === parentChild.child_id && p.game_id === 7);
assert.equal(afterProgress.play_count, beforePlayCount + 1, 'A duplicate event must not increment play count twice');
assert.throws(
  () => store.recordGameCompletion({ ...completionEvent, starsEarned: 2 }),
  /COMPLETION_EVENT_ID_CONFLICT/,
  'An event ID reused with a different payload must be rejected'
);

store.signOut();
assert.equal(store.firebaseAuthenticated, false,
  'Local session state must clear on sign-out');
assert.equal(store.isEntryCompleted(), false,
  'Registered parent access must be blocked after sign-out');
assert.equal(store.getChildren().length, 0, 'Registered child profiles must be hidden after sign-out');

store.continueAsGuest('en-US');
assert.equal(store.getParent().parent_id, guestParentId,
  'Guest mode must restore the preserved guest identity');
assert.equal(store.getActiveChild().child_id, guestChild.child_id,
  'Guest mode must restore the original child profile');
assert.equal(store.getChildren().length, 1,
  'Guest profile must remain available after account switching');

console.log('Firebase parent store isolation tests passed.');

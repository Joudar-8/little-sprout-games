import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/auth.js', import.meta.url), 'utf8');
for (const required of [
  'createUserWithEmailAndPassword',
  'signInWithEmailAndPassword',
  'sendEmailVerification',
  'reload',
  'sendPasswordResetEmail',
  'indexedDBLocalPersistence',
  'setPersistence',
  'onAuthStateChanged',
  'signOut',
  'initializeLocalFirebase'
]) {
  assert.ok(source.includes(required), `Missing Firebase Auth capability: ${required}`);
}
assert.doesNotMatch(source, /localStorage|sessionStorage|password_hash|btoa\s*\(/,
  'Firebase Auth service must not persist credentials or reversible password encodings');
assert.doesNotMatch(source, /https:\/\/[^'`]*googleapis\.com/,
  'Auth service must not contain a production endpoint');
assert.match(source, /emailVerified/);
assert.match(source, /if\s*\(!credential\.user\.emailVerified\)/,
  'Sign-in must reject Firebase identities whose email address is not verified');
assert.match(source, /auth\/email-not-verified/,
  'Unverified sign-in must return a stable, safe error code');
assert.match(source, /getSafeAuthErrorMessage/);
console.log('Firebase Auth service static safety checks passed.');

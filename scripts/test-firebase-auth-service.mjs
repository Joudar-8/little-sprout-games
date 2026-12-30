import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/auth.js', import.meta.url), 'utf8');
for (const required of [
  'createUserWithEmailAndPassword',
  'EmailAuthProvider',
  'reauthenticateWithCredential',
  'signInWithEmailAndPassword',
  'sendEmailVerification',
  'reload',
  'sendPasswordResetEmail',
  'export async function reauthenticateParentAccount(password, expectedUid = null)',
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
assert.match(source, /if\s*\(!credential\.user\.emailVerified\)\s*\{\s*await signOut\(auth\)/,
  'Unverified sign-in must clear the authenticated Firebase session');
assert.match(source, /export async function resendParentVerificationEmail\(\{ email, password \}\)/,
  'Verification resend must reauthenticate using explicit credentials');
assert.match(source, /finally\s*\{\s*\/\/ The verification-only flow must never leave a parent session active\.\s*await signOut\(auth\)/,
  'Verification resend must always clear the temporary Firebase session');
assert.match(source, /getSafeAuthErrorMessage/);
assert.ok(source.includes("if (!user || !user.email || !user.emailVerified)"),
  "Sensitive actions require a currently signed-in verified parent");
assert.ok(source.includes("if (expectedUid && user.uid !== expectedUid)"),
  "Reauthentication must be bound to the expected parent UID");
assert.ok(source.includes("EmailAuthProvider.credential(user.email, password)"),
  "Reauthentication must use the current parent email and supplied password");
assert.doesNotMatch(source, /localStorage\\.setItem\\([^\\n]*password|sessionStorage\\.setItem\\([^\\n]*password/,
  "Parent password must never be persisted");
console.log('Firebase Auth service static safety checks passed.');

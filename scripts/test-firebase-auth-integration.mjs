import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [main, store, auth, platform, dashboard] = await Promise.all([
  readFile(new URL('../src/main.js', import.meta.url), 'utf8'),
  readFile(new URL('../src/store.js', import.meta.url), 'utf8'),
  readFile(new URL('../src/auth.js', import.meta.url), 'utf8'),
  readFile(new URL('../src/i18nPlatform.js', import.meta.url), 'utf8'),
  readFile(new URL('../src/parentDashboard.js', import.meta.url), 'utf8')
]);

for (const capability of [
  'registerParentCredentials',
  'signInParentCredentials',
  'resendParentVerificationEmail',
  'requestParentPasswordReset',
  'getSafeAuthErrorMessage'
]) {
  assert.ok(main.includes(capability), 'Main UI must import and call ' + capability);
}
assert.match(main, /register-form[\s\S]*?addEventListener\('submit', async/);
assert.match(main, /verify-form[\s\S]*?resendParentVerificationEmail/);
assert.match(main, /signin-form[\s\S]*?signInParentCredentials/);
assert.match(main, /btn-password-reset[\s\S]*?requestParentPasswordReset/);
assert.doesNotMatch(main, /246810|pendingReg|store\.registerParent\(|store\.signInParent\(/,
  'The demo verification and local password login flows must be removed');
assert.match(store, /setFirebaseParent\(identity/);
assert.match(store, /guestParentAccount = previousParent/,
  'Guest data must be retained separately when switching to Firebase parent identity');
assert.doesNotMatch(main, /setFirebaseParent\(result\.identity,\s*\{[^}]*claimGuest:\s*true/,
  'Registration must not migrate guest data without explicit consent');
assert.match(main, /guestProgressSeparateNotice/,
  'The UI must explain that guest progress remains separate');
assert.match(store, /account_status === 'registered' && !this\.firebaseAuthenticated/,
  'Registered parent access must be blocked without a live Firebase session');
assert.match(store, /setFirebaseAuthState\(identity\)/,
  'The persisted Firebase session must be reconciled with the local parent identity');
assert.match(main, /store\.getParent\(\)\?\.account_status === 'registered'[\s\S]*?getCurrentParentIdentity\(\)/,
  'Only a stored registered parent should trigger Firebase session restoration; Guest mode must not connect');
assert.match(dashboard, /parent\.account_status === 'registered'[\s\S]*?secureDeletionPending/,
  'Local-only deletion must not be presented as complete Firebase account deletion');
assert.match(main, /onOpenAuth: async \(mode\)[\s\S]*?await signOutParentAccount\(\)/,
  'Switching auth modes must terminate an active Firebase session first');
assert.match(dashboard, /await signOutParentAccount\(\)/,
  'Parent dashboard sign-out must terminate the Firebase session');
assert.doesNotMatch(store, /password_hash:\s*btoa|btoa\s*\(/,
  'The local store must never create reversible password encodings');
assert.match(store, /delete account\.password_hash/,
  'Legacy reversible password encodings must be scrubbed on load');
assert.match(auth, /sendEmailVerification/);
assert.match(auth, /sendPasswordResetEmail/);
assert.match(platform, /verifyEmailInstructions/);
assert.match(platform, /resendVerificationBtn/);
assert.match(platform, /verifiedContinueBtn/);
assert.match(platform, /passwordResetSent/);
assert.equal((platform.match(/verifyEmailInstructions:/g) || []).length, 8,
  'Parent auth instructions must be translated for all eight supported locales');
assert.equal((platform.match(/secureDeletionPending:/g) || []).length, 8,
  'Secure deletion status must be translated for all eight supported locales');
assert.equal((platform.match(/guestProgressSeparateNotice:/g) || []).length, 8,
  'Guest data isolation notice must be translated for all eight supported locales');
assert.equal((platform.match(/resendVerificationBtn:/g) || []).length, 8,
  'Verification resend label must be translated for all eight supported locales');

console.log('Firebase parent authentication UI integration checks passed.');

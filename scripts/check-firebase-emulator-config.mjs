import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const firebase = JSON.parse(await readFile(new URL('../firebase.json', import.meta.url), 'utf8'));
const aliases = JSON.parse(await readFile(new URL('../.firebaserc', import.meta.url), 'utf8'));
const rules = await readFile(new URL('../firestore.rules', import.meta.url), 'utf8');
const ignore = await readFile(new URL('../.gitignore', import.meta.url), 'utf8');

assert.equal(aliases.projects?.default, 'demo-montisprout-dev',
  'Firebase CLI default must remain a non-deployable demo project');
assert.equal(firebase.firestore?.rules, 'firestore.rules',
  'Firebase emulator must load the reviewed Firestore rules file');
assert.equal(firebase.emulators?.auth?.host, '127.0.0.1');
assert.equal(firebase.emulators?.auth?.port, 9099);
assert.equal(firebase.emulators?.firestore?.host, '127.0.0.1');
assert.equal(firebase.emulators?.firestore?.port, 8080);
assert.equal(firebase.emulators?.functions?.host, '127.0.0.1');
assert.equal(firebase.emulators?.functions?.port, 5001);
assert.equal(firebase.functions?.source, 'functions');
assert.equal(firebase.functions?.runtime, 'nodejs22');
assert.equal(firebase.emulators?.ui?.host, '127.0.0.1');
assert.equal(firebase.emulators?.ui?.port, 4000);
assert.equal(firebase.emulators?.singleProjectMode, true);
assert.match(rules, /match\s*\/\{document=\*\*\}/);
assert.match(rules, /function\s+ownsParent/,
  'Parent paths must be bound to the authenticated UID');
assert.match(rules, /request\.auth\.token\.email_verified\s*==\s*true/,
  'Cloud parent data requires a verified email identity');
assert.match(rules, /allow\s+read\s*,\s*write\s*:\s*if\s+false\s*;/,
  'Every unlisted Firestore path must remain denied by default');
for (const pattern of ['.firebase/', 'firebase-debug.log', '.env', '!.env.example',
  'android/app/google-services.json', '*.jks', '*.keystore']) {
  assert.ok(ignore.split(/\r?\n/).includes(pattern),
    `Missing .gitignore protection: ${pattern}`);
}

console.log('Firebase emulator configuration checks passed (demo project; no cloud project).');

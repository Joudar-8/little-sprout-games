import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../src/firebase.js', import.meta.url), 'utf8');
assert.match(source, /from ['"]firebase\/app['"]/);
assert.match(source, /from ['"]firebase\/auth['"]/);
assert.match(source, /from ['"]firebase\/firestore['"]/);
assert.match(source, /from ['"]firebase\/functions['"]/);
assert.match(source, /Capacitor\.isNativePlatform\(\)/);
assert.match(source, /if \(!import\.meta\.env\.DEV\)/);
assert.match(source, /VITE_FIREBASE_PROJECT_ID/);
assert.match(source, /demo-montisprout-dev/);
assert.match(source, /connectAuthEmulator\(/);
assert.match(source, /connectFirestoreEmulator\(/);
assert.match(source, /connectFunctionsEmulator\(/);
assert.match(source, /if \(!emulatorHost\)/);
assert.match(source, /Firebase cloud access is disabled/);
assert.doesNotMatch(source, /https:\/\/[^'`]*googleapis\.com/);
console.log('Firebase client safety checks passed (local emulator only; no production endpoint).');

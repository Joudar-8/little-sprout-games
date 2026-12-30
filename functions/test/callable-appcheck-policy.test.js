import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('all callable endpoints keep App Check enforced outside an explicitly opted-in emulator', async () => {
  const source = await readFile(new URL('../src/index.js', import.meta.url), 'utf8');
  assert.match(source, /process\.env\.FUNCTIONS_EMULATOR === 'true'/);
  assert.match(source, /process\.env\.MONTISPROUT_EMULATOR_SKIP_APPCHECK === 'true'/);
  assert.match(source, /const enforceCallableAppCheck = !\(/);
  const uses = source.match(/enforceAppCheck:\s*enforceCallableAppCheck/g) || [];
  assert.equal(uses.length, 6, 'Every callable endpoint must use the shared App Check policy.');
  assert.match(source, /consumeAppCheckToken:\s*enforceCallableAppCheck/);
  assert.match(source, /request\.app\?\.alreadyConsumed\s*===\s*true/);
  assert.doesNotMatch(source, /enforceAppCheck:\s*false/);
});

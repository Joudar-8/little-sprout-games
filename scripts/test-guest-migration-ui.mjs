import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const [dashboard, main, auth, locales, client] = await Promise.all([
  read('../src/parentDashboard.js'),
  read('../src/main.js'),
  read('../src/auth.js'),
  read('../src/i18nPlatform.js'),
  read('../src/guestMigrationClient.js')
]);

assert.match(dashboard, /identity\?\.emailVerified/);
assert.match(dashboard, /identity\.uid === store\.getParent\(\)\?\.parent_id/);
assert.match(dashboard, /pd-migration-preview/);
assert.match(dashboard, /pd-migration-consent/);
assert.match(dashboard, /pd-migration-password/);
assert.match(dashboard, /reauthenticateParentAccount\(password, identity\?\.uid \|\| null\)/);
assert.match(dashboard, /migrationClient\.execute\(\{/);
assert.match(dashboard, /consent: true/);
assert.match(dashboard, /result\.status !== 'VERIFIED'/);
assert.match(dashboard, /guestMigrationVerified/);
assert.match(dashboard, /guestMigrationFailed/);
assert.doesNotMatch(dashboard, /deleteParentAccount\(\).*guestParentAccount/s,
  'Guest migration UI must not delete guest data');
assert.match(main, /identity: activeParentIdentity/);
assert.match(auth, /export async function reauthenticateParentAccount/);
assert.match(client, /receipt\.serverVerifiedDigest !== pending\.digest/);
assert.ok((locales.match(/guestMigrationTitle:/g) || []).length >= 8,
  'Guest migration UI strings must exist in all eight locale dictionaries');
assert.ok((locales.match(/guestMigrationConsent:/g) || []).length >= 8,
  'Parental consent must be represented in all eight locale dictionaries');

console.log('Guest migration parent-dashboard integration checks passed.');

assert.match(dashboard, /pd-migration-recover/);
assert.match(dashboard, /migrationClient\.recover\(\{ identity \}\)/);
assert.match(client, /getGuestMigrationStatus/);
assert.match(client, /MIGRATION_RECOVERY_SOURCE_MISMATCH/);
assert.ok((locales.match(/guestMigrationRecover:/g) || []).length >= 8,
  'Recovery controls must be localized in all eight locale dictionaries');

assert.match(dashboard, /let migrationCompleted = false/);
assert.match(dashboard, /migrationCompleted = true/);
assert.match(dashboard, /migrationPreviewButton\.disabled = migrationCompleted/);
assert.match(dashboard, /migrationRecoverButton\.disabled = migrationCompleted/);

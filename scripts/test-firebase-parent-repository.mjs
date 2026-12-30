import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [repository, store, main, rules] = await Promise.all([
  readFile(new URL('../src/parentRepository.js', import.meta.url), 'utf8'),
  readFile(new URL('../src/store.js', import.meta.url), 'utf8'),
  readFile(new URL('../src/main.js', import.meta.url), 'utf8'),
  readFile(new URL('../firestore.rules', import.meta.url), 'utf8')
]);

assert.match(repository, /user\.emailVerified/);
assert.match(repository, /user\.uid !== uid/);
assert.match(repository, /runTransaction\(firestore/);
assert.match(repository, /existingEmail !== authenticatedEmail/);
assert.match(repository, /schemaVersion: 1/);
assert.match(repository, /collection\(firestore, 'parents', parentId, 'children'\)/);
assert.match(repository, /transaction\.update\(childRef/);
assert.match(repository, /transaction\.set\(childRef/);
assert.match(repository, /createdAt: now/);
assert.match(repository, /updatedAt: now/);
assert.match(repository, /SUPPORTED_LANGUAGES/);
assert.match(repository, /\^\[A-Za-z0-9_-\]\{1,128\}\$/,
  'Child IDs must be bounded and cannot contain Firestore path separators');
assert.match(repository, /timestampToIso\(data\.createdAt, 'createdAt'\)/);
assert.match(repository, /timestampToIso\(data\.updatedAt, 'updatedAt'\)/);
assert.match(repository, /typeof value\.toDate !== 'function'/,
  'Missing or malformed cloud timestamps must fail closed instead of being replaced with the current time');
assert.doesNotMatch(repository, /new Date\(\)\.toISOString\(\)/,
  'Cloud profile reads must not fabricate timestamps');
assert.doesNotMatch(repository, /gameProgress|storyProgress|purchaseRecords|deleteDoc/,
  'This repository must not write progress, purchases, or deletion records');
assert.match(store, /c\.cloud_synced === true/,
  'Registered profiles must stay hidden until confirmed cloud persistence');
assert.match(store, /mergeCloudChildProfiles\(parentId, cloudChildren\)/);
assert.match(store, /markChildCloudSynced\(childId\)/);
assert.match(store, /guestParentAccount/,
  'Guest identity and data must remain isolated from registered cloud profiles');
assert.match(main, /await ensureParentProfile\(identity\)/);
assert.match(main, /await listParentChildProfiles\(identity\.uid\)/);
assert.match(main, /await saveParentChildProfile\(parentId, child\)/);
assert.match(main, /store\.markChildCloudSynced\(child\.child_id\)/);
assert.match(rules, /request\.auth\.token\.email_verified == true/);
assert.match(rules, /allow create: if ownsParent\(parentId\) && parentNotDeleted\(parentId\) && parentWritable\(parentId\) && validChildDocument\(\)/);
assert.match(rules, /allow update: if ownsParent\(parentId\) && parentNotDeleted\(parentId\) && parentWritable\(parentId\)/);
assert.match(rules, /function parentWritable\(parentId\)/);\nassert.match(rules, /function parentNotDeleted\(parentId\)/);
assert.match(rules, /deletionStatus == 'ACTIVE'/);
assert.match(rules, /allow write: if false/);

console.log('Firebase parent and child repository contract checks passed.');

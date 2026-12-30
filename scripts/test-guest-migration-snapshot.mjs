import assert from 'node:assert/strict';
import { webcrypto } from 'node:crypto';
import { buildGuestMigrationSnapshot, chunkMigrationRecords, canonicalJson } from '../src/guestMigrationSnapshot.js';

const migrationId = '9c1b6c8a-40c3-4f82-9c5e-2b44d1e4a6f1';
const db = {
  guestParentAccount: { parent_id: 'guest_abc', account_status: 'guest', email: 'must-not-export@example.com' },
  parentAccount: { parent_id: 'registered_uid', account_status: 'registered' },
  childProfiles: [
    { child_id: 'child_guest', parent_id: 'guest_abc', nickname: 'Sprout', age_level: 2, interface_language: 'en-US', learning_language: 'ar', audio_language: 'en-US', created_at: '2026-01-01T00:00:00Z', stars: 99, achievements: ['x'], cloud_synced: false },
    { child_id: 'child_registered', parent_id: 'registered_uid', nickname: 'Other', age_level: 1, interface_language: 'en-US', learning_language: 'en-US', audio_language: 'en-US', created_at: '2026-01-01T00:00:00Z' }
  ],
  learningHistory: [
    { id: 'hist_1', child_id: 'child_guest', game_id: 1, category: 'language and phonics', level: 1, stars: 3, duration_seconds: 45, timestamp: '2026-12-29T10:00:00Z' },
    { id: 'hist_other', child_id: 'child_registered', game_id: 2, category: 'logic and puzzles', level: 1, stars: 1, duration_seconds: 20, timestamp: '2026-12-29T10:00:00Z' }
  ],
  gameProgress: [
    { child_id: 'child_guest', game_id: 1, category: 'language and phonics', progress: 100, stars: 3, completion_status: 'completed', play_count: 1, total_seconds: 45, last_played: '2026-12-29T10:00:00Z', updated_at: '2026-12-29T10:00:00Z', private_note: 'drop me' }
  ],
  beyondScreenCompleted: { child_guest: { garden: '2026-12-29T10:00:00Z' }, child_registered: { unrelated: '2026-12-29T10:00:00Z' } },
  purchases: [{ token: 'secret' }], entitlements: [{ game_id: 1 }], registeredAccounts: [{ password_hash: 'base64' }]
};
const snapshot = await buildGuestMigrationSnapshot(db, { migrationId, cryptoImpl: webcrypto });
assert.deepEqual(snapshot.manifest.counts, { children: 1, sessions: 1, game_progress: 1, beyond_screen: 1 });
assert.equal(snapshot.children[0].child_id, 'child_guest');
assert.equal(snapshot.sessions[0].category_id, 'language');
assert.match(snapshot.sessions[0].event_id, /^[a-f0-9]{64}$/);
assert.equal('stars' in snapshot.children[0], false);
assert.equal('private_note' in snapshot.game_progress[0], false);
assert.equal(JSON.stringify(snapshot).includes('must-not-export'), false);
assert.equal(JSON.stringify(snapshot).includes('secret'), false);
assert.equal(JSON.stringify(snapshot).includes('base64'), false);
assert.equal(JSON.stringify(snapshot).includes('child_registered'), false);
assert.equal(canonicalJson({ b: 2, a: 1 }), canonicalJson({ a: 1, b: 2 }));
const chunks = chunkMigrationRecords(snapshot, { maxBytes: 2048, maxRecords: 2 });
assert.equal(chunks.length, 4);
assert.deepEqual(chunks.map((chunk) => chunk.chunk_id), [
  migrationId + '-0000', migrationId + '-0001', migrationId + '-0002', migrationId + '-0003'
]);
assert.ok(chunks.every((chunk) => chunk.records.length <= 2));
await assert.rejects(() => buildGuestMigrationSnapshot({ ...db, guestParentAccount: null }, { migrationId, cryptoImpl: webcrypto }), /NO_GUEST_SNAPSHOT/);
const crossParent = await buildGuestMigrationSnapshot({ ...db, learningHistory: [{ ...db.learningHistory[0], child_id: 'child_unknown' }] }, { migrationId, cryptoImpl: webcrypto });
assert.equal(crossParent.manifest.counts.sessions, 0);
const bad = { ...db, childProfiles: [{ ...db.childProfiles[0], interface_language: 'xx' }] };
await assert.rejects(() => buildGuestMigrationSnapshot(bad, { migrationId, cryptoImpl: webcrypto }), /Unsupported migration locale/);
console.log('Guest migration snapshot tests passed.');

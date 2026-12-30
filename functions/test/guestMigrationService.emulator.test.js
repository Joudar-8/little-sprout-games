import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { createGuestMigrationService } from '../src/guestMigrationService.js';

const emulatorAvailable = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k => [k,canonical(value[k])]));
  return value;
}
const digest = value => createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');

test('Firestore emulator: guest migration accepts ordered chunks once and verifies server digest', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({projectId:'demo-montisprout-dev'},'guest-migration-emulator-test');
  const db = getFirestore(app);
  const uid = 'emulator_guest_migration_parent';
  await db.doc(`parents/${uid}`).set({email:'parent@example.test',schemaVersion:1});
  const migrationId = '123e4567-e89b-42d3-a456-426614174000';
  const child = {
    child_id:'guest_child_1',nickname:'Sprout',age_level:1,
    interface_language:'en-US',learning_language:'en-US',audio_language:'en-US',
    created_at:'2026-01-01T00:00:00.000Z',schema_version:1
  };
  const session = {
    event_id:'a'.repeat(64),original_record_id:'history_1',child_id:child.child_id,
    game_id:5,category_id:'math',level:1,stars:2,duration_seconds:42,
    completed_at:'2026-12-29T10:00:00.000Z'
  };
  const progress = {
    child_id:child.child_id,game_id:5,category_id:'math',progress:100,stars:2,
    completion_status:'completed',play_count:1,total_seconds:42,
    last_played:'2026-12-29T10:00:00.000Z',updated_at:'2026-12-29T10:00:00.000Z',schema_version:1
  };
  const activity = {
    child_id:child.child_id,activity_id:'plant_a_seed',
    completed_at:'2026-12-28T10:00:00.000Z',schema_version:1
  };
  const payload = {
    schema_version:1,migration_id:migrationId,children:[child],sessions:[session],
    game_progress:[progress],beyond_screen:[activity]
  };
  const chunks = [
    {record_type:'children',records:[child]},
    {record_type:'sessions',records:[session]},
    {record_type:'game_progress',records:[progress]},
    {record_type:'beyond_screen',records:[activity]}
  ];
  const service = createGuestMigrationService({db,serverTimestamp:()=>FieldValue.serverTimestamp()});
  try {
    assert.equal((await service.begin(uid,{migrationId,payloadDigest:digest(payload),expectedChunks:4,
      counts:{children:1,sessions:1,game_progress:1,beyond_screen:1}})).status,'IN_PROGRESS');
    for (let i=0;i<chunks.length;i++) {
      const chunk = chunks[i];
      const input = {migrationId,chunkId:`${migrationId}-${String(i).padStart(4,'0')}`,
        chunkIndex:i,recordType:chunk.record_type,records:chunk.records};
      assert.equal((await service.submitChunk(uid,input)).status,'accepted');
      assert.equal((await service.submitChunk(uid,input)).status,'already_accepted');
    }
    const result = await service.finalize(uid,{migrationId});
    assert.equal(result.status,'COMPLETED');
    assert.equal((await service.finalize(uid,{migrationId})).status,'COMPLETED');
    assert.equal((await service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0003`,chunkIndex:3,recordType:'beyond_screen',records:[activity]})).status,'already_accepted');
    assert.equal((await db.doc(`parents/${uid}/children/${child.child_id}`).get()).exists,true);
    assert.equal((await db.doc(`parents/${uid}/children/${child.child_id}/sessions/${session.event_id}`).get()).exists,true);
    const daily = await db.doc(`parents/${uid}/children/${child.child_id}/dailyActivity/2026-12-29`).get();
    assert.equal(daily.data().sessionsCompleted,1);
    assert.equal(daily.data().starsEarned,2);
    const game = (await db.doc(`parents/${uid}/children/${child.child_id}/gameProgress/5`).get()).data();
    assert.equal(game.playCount,1);
    assert.equal(game.sessionsCompleted,1);
    assert.equal(game.starsEarned,2);
    assert.equal(game.totalDurationSeconds,42);
    assert.equal((await db.doc(`parents/${uid}/children/${child.child_id}/beyondScreen/plant_a_seed`).get()).exists,true);
    const receipt = await db.doc(`parents/${uid}/migrationReceipts/${migrationId}`).get();
    assert.equal(receipt.data().serverVerifiedDigest,digest(payload));
    await assert.rejects(service.begin(uid,{migrationId:'323e4567-e89b-42d3-a456-426614174000',
      payloadDigest:digest(payload),expectedChunks:4,
      counts:{children:1,sessions:1,game_progress:1,beyond_screen:1}}),{code:'already-exists'});
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});

test('Firestore emulator: guest migration rejects a conflicting child profile and preserves it', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({projectId:'demo-montisprout-dev'},'guest-migration-conflict-test');
  const db = getFirestore(app);
  const uid = 'emulator_guest_migration_conflict';
  const migrationId = '223e4567-e89b-42d3-a456-426614174000';
  const child = {child_id:'existing_child',nickname:'New name',age_level:1,
    interface_language:'en-US',learning_language:'en-US',audio_language:'en-US',
    created_at:'2026-01-01T00:00:00.000Z',schema_version:1};
  const payload = {schema_version:1,migration_id:migrationId,children:[child],sessions:[],game_progress:[],beyond_screen:[]};
  const service = createGuestMigrationService({db});
  try {
    await db.doc(`parents/${uid}`).set({email:'parent@example.test',schemaVersion:1});
    await db.doc(`parents/${uid}/children/existing_child`).set({nickname:'Original name',ageLevel:1,
      interfaceLanguage:'en-US',learningLanguage:'en-US',audioLanguage:'en-US',
      createdAt:new Date('2026-01-01T00:00:00.000Z'),updatedAt:new Date(),schemaVersion:1});
    await service.begin(uid,{migrationId,payloadDigest:digest(payload),expectedChunks:1,
      counts:{children:1,sessions:0,game_progress:0,beyond_screen:0}});
    await assert.rejects(service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0000`,
      chunkIndex:0,recordType:'children',records:[child]}),{code:'already-exists'});
    const saved = await db.doc(`parents/${uid}/children/existing_child`).get();
    assert.equal(saved.data().nickname,'Original name');
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});


test('Firestore emulator: duplicate logical records across different chunks are rejected', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({projectId:'demo-montisprout-dev'},'guest-migration-duplicate-ledger-test');
  const db = getFirestore(app);
  const uid = 'emulator_guest_migration_duplicate_ledger';
  const migrationId = '423e4567-e89b-42d3-a456-426614174000';
  const childId = 'duplicate_test_child';
  const session = {
    event_id:'d'.repeat(64),original_record_id:'history_duplicate',child_id:childId,
    game_id:5,category_id:'math',level:1,stars:1,duration_seconds:20,
    completed_at:'2026-12-29T10:00:00.000Z'
  };
  const service = createGuestMigrationService({db});
  try {
    await db.doc(`parents/${uid}`).set({email:'parent@example.test',schemaVersion:1});
    await db.doc(`parents/${uid}/children/${childId}`).set({
      nickname:'Sprout',ageLevel:1,interfaceLanguage:'en-US',learningLanguage:'en-US',
      audioLanguage:'en-US',createdAt:new Date('2026-01-01T00:00:00.000Z'),schemaVersion:1
    });
    await service.begin(uid,{migrationId,payloadDigest:'e'.repeat(64),expectedChunks:2,
      counts:{children:0,sessions:2,game_progress:0,beyond_screen:0}});
    const first = await service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0000`,
      chunkIndex:0,recordType:'sessions',records:[session]});
    assert.equal(first.status,'accepted');
    await assert.rejects(service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0001`,
      chunkIndex:1,recordType:'sessions',records:[session]}),{code:'already-exists'});
    const receipt = await db.doc(`parents/${uid}/migrationReceipts/${migrationId}`).get();
    assert.equal(receipt.data().acceptedCounts.sessions,1);
    const duplicateLedgerId = digest({recordType:'sessions',eventId:session.event_id});
    const duplicateLedger = await db.doc(`parents/${uid}/migrationReceipts/${migrationId}/records/sessions_${duplicateLedgerId}`).get();
    assert.equal(duplicateLedger.exists,true);
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});


test('Firestore emulator: migration status inspection exposes only resumable metadata', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({projectId:'demo-montisprout-dev'},'guest-migration-inspect-test');
  const db = getFirestore(app);
  const uid = 'emulator_guest_migration_inspect';
  const migrationId = '523e4567-e89b-42d3-a456-426614174000';
  const child = {child_id:'inspect_child',nickname:'Sprout',age_level:1,
    interface_language:'en-US',learning_language:'en-US',audio_language:'en-US',
    created_at:'2026-01-01T00:00:00.000Z',schema_version:1};
  const payload = {schema_version:1,migration_id:migrationId,children:[child],sessions:[],game_progress:[],beyond_screen:[]};
  const service = createGuestMigrationService({db});
  try {
    await db.doc(`parents/${uid}`).set({email:'parent@example.test',schemaVersion:1});
    assert.deepEqual(await service.inspect(uid),{status:'NONE'});
    await service.begin(uid,{migrationId,payloadDigest:digest(payload),expectedChunks:1,
      counts:{children:1,sessions:0,game_progress:0,beyond_screen:0}});
    const chunk = {chunk_id:`${migrationId}-0000`,chunk_index:0,record_type:'children',records:[child]};
    await service.submitChunk(uid,{migrationId,chunkId:chunk.chunk_id,chunkIndex:0,
      recordType:chunk.record_type,records:chunk.records});
    const status = await service.inspect(uid);
    assert.equal(status.status,'IN_PROGRESS');
    assert.equal(status.migrationId,migrationId);
    assert.equal(status.payloadDigest,digest(payload));
    assert.deepEqual(status.counts,{children:1,sessions:0,game_progress:0,beyond_screen:0});
    assert.deepEqual(status.acceptedChunkIndexes,[0]);
    assert.equal(Object.hasOwn(status,'chunks'),false);
    const tamperedChunkRef = db.doc(`parents/${uid}/migrationReceipts/${migrationId}/chunks/tampered-extra`);
    await tamperedChunkRef.set({
      chunkIndex:0,recordType:'children',records:[child],recordCount:1,
      digest:digest({recordType:'children',records:[child]})
    });
    await assert.rejects(service.inspect(uid),{code:'failed-precondition'});
    await tamperedChunkRef.delete();
    await service.finalize(uid,{migrationId});
    assert.equal((await service.inspect(uid)).status,'COMPLETED');
    await db.doc(`parents/${uid}/migrationReceipts/${migrationId}`).update({
      counts:{children:'1',sessions:0,game_progress:0,beyond_screen:0}
    });
    await assert.rejects(service.inspect(uid),{code:'failed-precondition'});
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});


test('Firestore emulator: distinct child and activity ID tuples cannot collide in the migration ledger', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({projectId:'demo-montisprout-dev'},'guest-migration-ledger-collision-test');
  const db = getFirestore(app);
  const uid = 'emulator_guest_migration_ledger_collision';
  const migrationId = '623e4567-e89b-42d3-a456-426614174000';
  const childA = 'child_a';
  const childB = 'child';
  const activityA = 'b_c';
  const activityB = 'a_b_c';
  const service = createGuestMigrationService({db});
  try {
    await db.doc(`parents/${uid}`).set({email:'parent@example.test',schemaVersion:1});
    for (const childId of [childA,childB]) {
      await db.doc(`parents/${uid}/children/${childId}`).set({
        nickname:'Sprout',ageLevel:1,interfaceLanguage:'en-US',learningLanguage:'en-US',
        audioLanguage:'en-US',createdAt:new Date('2026-01-01T00:00:00.000Z'),schemaVersion:1
      });
    }
    await service.begin(uid,{migrationId,payloadDigest:'f'.repeat(64),expectedChunks:2,
      counts:{children:0,sessions:0,game_progress:0,beyond_screen:2}});
    const first = {child_id:childA,activity_id:activityA,completed_at:'2026-12-29T10:00:00.000Z',schema_version:1};
    const second = {child_id:childB,activity_id:activityB,completed_at:'2026-12-29T10:00:00.000Z',schema_version:1};
    await service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0000`,chunkIndex:0,
      recordType:'beyond_screen',records:[first]});
    const result = await service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0001`,chunkIndex:1,
      recordType:'beyond_screen',records:[second]});
    assert.equal(result.status,'accepted');
    const receipt = await db.doc(`parents/${uid}/migrationReceipts/${migrationId}`).get();
    assert.equal(receipt.data().acceptedCounts.beyond_screen,2);
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});


test('Firestore emulator: deletion lock blocks migration begin, chunk writes, and finalize', {
  skip: !emulatorAvailable && 'Requires FIRESTORE_EMULATOR_HOST from Firebase Emulator Suite'
}, async () => {
  const app = initializeApp({projectId:'demo-montisprout-dev'},'guest-migration-deletion-lock-test');
  const db = getFirestore(app);
  const uid = 'emulator_guest_migration_deletion_lock';
  const migrationId = '723e4567-e89b-42d3-a456-426614174000';
  const child = {child_id:'locked_child',nickname:'Sprout',age_level:1,
    interface_language:'en-US',learning_language:'en-US',audio_language:'en-US',
    created_at:'2026-01-01T00:00:00.000Z',schema_version:1};
  const payload = {schema_version:1,migration_id:migrationId,children:[child],sessions:[],game_progress:[],beyond_screen:[]};
  const service = createGuestMigrationService({db});
  try {
    await db.doc(`parents/${uid}`).set({
      email:'parent@example.test',schemaVersion:1,
      deletionStatus:'REQUESTED',deletionRequestId:'delete-request-1'
    });
    await db.doc(`deletionRequests/${uid}`).set({
      requestId:'delete-request-1',status:'REQUESTED',schemaVersion:1
    });
    const manifest = {status:'IN_PROGRESS',schemaVersion:1,payloadDigest:digest(payload),
      expectedChunks:1,counts:{children:1,sessions:0,game_progress:0,beyond_screen:0},
      acceptedCounts:{children:0,sessions:0,game_progress:0,beyond_screen:0}};
    await db.doc(`parents/${uid}/migrationReceipts/${migrationId}`).set(manifest);
    await assert.rejects(service.begin(uid,{migrationId,payloadDigest:digest(payload),expectedChunks:1,
      counts:{children:1,sessions:0,game_progress:0,beyond_screen:0}}),{code:'failed-precondition'});
    await assert.rejects(service.submitChunk(uid,{migrationId,chunkId:`${migrationId}-0000`,
      chunkIndex:0,recordType:'children',records:[child]}),{code:'failed-precondition'});
    await assert.rejects(service.finalize(uid,{migrationId}),{code:'failed-precondition'});
    const receipt = await db.doc(`parents/${uid}/migrationReceipts/${migrationId}`).get();
    assert.equal(receipt.data().status,'IN_PROGRESS');
    assert.equal(receipt.data().acceptedCounts.children,0);
  } finally {
    await db.recursiveDelete(db.doc(`parents/${uid}`));
    await deleteApp(app);
  }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createGuestMigrationClient } from '../src/guestMigrationClient.js';

const migrationId = '123e4567-e89b-42d3-a456-426614174000';
const counts = {children:1,sessions:1,game_progress:0,beyond_screen:0};
const snapshot = {
  schema_version:1,migration_id:migrationId,
  children:[{child_id:'guest_child'}],sessions:[{event_id:'a'.repeat(64)}],
  game_progress:[],beyond_screen:[],
  manifest:{digest:'b'.repeat(64),counts}
};
const chunks = [
  {chunk_id:migrationId+'-0000',chunk_index:0,record_type:'children',records:snapshot.children},
  {chunk_id:migrationId+'-0001',chunk_index:1,record_type:'sessions',records:snapshot.sessions}
];
function harness({failSecondOnce=false,beginStatus='IN_PROGRESS',receiptDigest=snapshot.manifest.digest,statusResponse={status:'IN_PROGRESS',migrationId,payloadDigest:snapshot.manifest.digest,counts,expectedChunks:2,acceptedChunkIndexes:[0],schemaVersion:1}}={}) {
  const values = new Map();
  const storage = {
    async get(){return values.get('active') || null;},
    async put(value){values.set('active',structuredClone(value));},
    async clear(){values.delete('active');}
  };
  const calls = [];
  let failed = false;
  const receipt = {
    status:'COMPLETED',payloadDigest:receiptDigest,serverVerifiedDigest:receiptDigest,
    schemaVersion:1,counts,completedAt:{toDate:()=>new Date('2026-12-30T00:00:00Z')}
  };
  const store={db:{guestParentAccount:{parent_id:'guest_parent',account_status:'guest'}},save(){}};
  const client = createGuestMigrationClient({
    store,
    storage,
    cryptoImpl:{randomUUID:()=>migrationId},
    snapshotBuilder:async()=>snapshot,
    chunker:()=>chunks,
    getServices:()=>({functions:{},firestore:{}}),
    callableFactory:(_functions,name)=>async(args)=>{
      calls.push({name,args});
      if(name==='getGuestMigrationStatus') return {data:statusResponse};
      if(name==='beginGuestMigration') return {data:{status:beginStatus}};
      if(name==='submitGuestMigrationChunk' && failSecondOnce && args.chunkIndex===1 && !failed) {
        failed=true;
        throw new Error('simulated network interruption');
      }
      if(name==='submitGuestMigrationChunk') return {data:{status:'accepted'}};
      if(name==='finalizeGuestMigration') return {data:{status:'COMPLETED'}};
      throw new Error('unexpected callable');
    },
    documentFactory:()=>({path:'receipt'}),
    serverRead:async()=>({exists:()=>true,data:()=>receipt})
  });
  return {client,storage,calls,store};
}

test('migration requires affirmative consent and a verified parent before any network call', async()=>{
  const {client,calls}=harness();
  await assert.rejects(client.execute({identity:{uid:'parent_uid',emailVerified:true},consent:false}),/EXPLICIT_PARENT_CONSENT_REQUIRED/);
  await assert.rejects(client.execute({identity:{uid:'parent_uid',emailVerified:false},consent:true}),/VERIFIED_PARENT_REQUIRED/);
  assert.equal(calls.length,0);
});

test('migration resumes with the same ID after interruption and verifies server receipt',async()=>{
  const {client,storage,calls}=harness({failSecondOnce:true});
  const identity={uid:'parent_uid',emailVerified:true};
  await client.preview({identity});
  await assert.rejects(client.execute({identity,consent:true}),/simulated network interruption/);
  const pendingAfterFailure=await storage.get();
  assert.equal(pendingAfterFailure.migrationId,migrationId);
  assert.equal(pendingAfterFailure.status,'UPLOADING');
  const result=await client.execute({identity,consent:true});
  assert.equal(result.status,'VERIFIED');
  assert.equal(result.migrationId,migrationId);
  assert.equal((await storage.get()).status,'VERIFIED');
  assert.equal(calls.filter(call=>call.name==='beginGuestMigration').length,2);
  assert.equal(calls.filter(call=>call.name==='finalizeGuestMigration').length,1);
});

test('migration rejects a mismatched server receipt and keeps the local pending snapshot',async()=>{
  const {client,storage}=harness({receiptDigest:'c'.repeat(64)});
  const identity={uid:'parent_uid',emailVerified:true};
  await client.preview({identity});
  await assert.rejects(client.execute({identity:{uid:'parent_uid',emailVerified:true},consent:true}),/MIGRATION_SERVER_RECEIPT_MISMATCH/);
  assert.equal((await storage.get()).status,'UPLOADING');
});

test('execution requires a prepared preview and cannot rebuild from changed guest data',async()=>{
  const {client,storage,calls,store}=harness();
  const identity={uid:'parent_uid',emailVerified:true};
  await assert.rejects(client.execute({identity,consent:true}),/MIGRATION_PREVIEW_REQUIRED/);
  const prepared=await client.preview({identity});
  store.db.guestParentAccount={parent_id:'guest_parent',account_status:'guest'};
  store.db.guestParentAccount.children=[{child_id:'changed_after_preview'}];
  await client.execute({identity,consent:true});
  const uploaded=calls.find(call=>call.name==='submitGuestMigrationChunk');
  assert.equal(uploaded.args.migrationId,prepared.migrationId);
  assert.deepEqual(uploaded.args.records,chunks[0].records);
  assert.equal((await storage.get()).digest,snapshot.manifest.digest);
});

test('prepared migration is bound to the previewing parent and guest source',async()=>{
  const {client,store}=harness();
  await client.preview({identity:{uid:'parent_uid',emailVerified:true}});
  await assert.rejects(client.execute({identity:{uid:'other_uid',emailVerified:true},consent:true}),/MIGRATION_BELONGS_TO_DIFFERENT_PARENT/);
  store.db.guestParentAccount.parent_id='different_guest';
  await assert.rejects(client.execute({identity:{uid:'parent_uid',emailVerified:true},consent:true}),/MIGRATION_GUEST_SOURCE_CHANGED/);
});


test('recovery rebuilds the exact guest snapshot from the server manifest after local state loss',async()=>{
  const {client,storage,calls}=harness();
  const identity={uid:'parent_uid',emailVerified:true};
  const result=await client.recover({identity});
  assert.equal(result.status,'RECOVERED');
  assert.equal(result.migrationId,migrationId);
  assert.equal(result.acceptedChunks,1);
  const pending=await storage.get();
  assert.equal(pending.status,'UPLOADING');
  assert.equal(pending.acceptedChunkIndexes[0],0);
  assert.equal(pending.digest,snapshot.manifest.digest);
  assert.equal(calls[0].name,'getGuestMigrationStatus');
});

test('recovery rejects a changed guest source without persisting a pending migration',async()=>{
  const {client,storage}=harness({statusResponse:{
    status:'IN_PROGRESS',migrationId,payloadDigest:'c'.repeat(64),counts,expectedChunks:2,
    acceptedChunkIndexes:[0],schemaVersion:1
  }});
  await assert.rejects(client.recover({identity:{uid:'parent_uid',emailVerified:true}}),/MIGRATION_RECOVERY_SOURCE_MISMATCH/);
  assert.equal(await storage.get(),null);
});


test('completed server migration can be recovered after local state loss and verified without re-upload',async()=>{
  const {client,calls,storage}=harness({beginStatus:'COMPLETED',statusResponse:{
    status:'COMPLETED',migrationId,payloadDigest:snapshot.manifest.digest,counts,
    expectedChunks:2,acceptedChunkIndexes:[0,1],schemaVersion:1
  }});
  const identity={uid:'parent_uid',emailVerified:true};
  const recovered=await client.recover({identity});
  assert.equal(recovered.status,'RECOVERED');
  assert.equal(recovered.acceptedChunks,2);
  const result=await client.execute({identity,consent:true});
  assert.equal(result.status,'VERIFIED');
  assert.equal((await storage.get()).status,'VERIFIED');
  assert.equal(calls.filter(call=>call.name==='submitGuestMigrationChunk').length,0);
  assert.equal(calls.filter(call=>call.name==='finalizeGuestMigration').length,0);
  assert.equal(calls.filter(call=>call.name==='beginGuestMigration').length,1);
});

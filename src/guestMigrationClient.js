import { doc, getDocFromServer } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { buildGuestMigrationSnapshot, chunkMigrationRecords } from './guestMigrationSnapshot.js';
import { initializeLocalFirebase } from './firebase.js';

const CALLABLE_TIMEOUT_MS = 60_000;
const MIGRATION_DB = 'montisprout_guest_migration_v1';
const MIGRATION_STORE = 'pending';

function openMigrationDb() {
  if (!globalThis.indexedDB) throw new Error('MIGRATION_STORAGE_UNAVAILABLE');
  return new Promise((resolve,reject) => {
    const request = indexedDB.open(MIGRATION_DB,1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(MIGRATION_STORE)) db.createObjectStore(MIGRATION_STORE,{keyPath:'key'});
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('MIGRATION_STORAGE_OPEN_FAILED'));
    request.onblocked = () => reject(new Error('MIGRATION_STORAGE_BLOCKED'));
  });
}

export function createIndexedDbMigrationStorage() {
  async function request(mode, action, value) {
    const db = await openMigrationDb();
    try {
      return await new Promise((resolve,reject) => {
        const tx = db.transaction(MIGRATION_STORE,mode);
        const store = tx.objectStore(MIGRATION_STORE);
        const req = action === 'get' ? store.get('active') : store.put({key:'active',...value});
        let result;
        req.onsuccess = () => { result = req.result; };
        req.onerror = () => reject(req.error || new Error('MIGRATION_STORAGE_REQUEST_FAILED'));
        tx.oncomplete = () => resolve(result || null);
        tx.onerror = () => reject(tx.error || new Error('MIGRATION_STORAGE_TRANSACTION_FAILED'));
        tx.onabort = () => reject(tx.error || new Error('MIGRATION_STORAGE_TRANSACTION_ABORTED'));
      });
    } finally { db.close(); }
  }
  return Object.freeze({
    get: async () => {
      const value = await request('readonly','get');
      if (!value) return null;
      const {key,...pending} = value;
      return pending;
    },
    put: async (pending) => { await request('readwrite','put',pending); },
    clear: async () => {
      const db = await openMigrationDb();
      try {
        await new Promise((resolve,reject) => {
          const tx = db.transaction(MIGRATION_STORE,'readwrite');
          tx.objectStore(MIGRATION_STORE).delete('active');
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error || new Error('MIGRATION_STORAGE_CLEAR_FAILED'));
          tx.onabort = () => reject(tx.error || new Error('MIGRATION_STORAGE_CLEAR_ABORTED'));
        });
      } finally { db.close(); }
    }
  });
}

function requireIdentity(identity) {
  if (!identity?.uid || identity.emailVerified !== true) {
    throw new Error('VERIFIED_PARENT_REQUIRED');
  }
  return identity.uid;
}

function sameCounts(a, b) {
  return ['children','sessions','game_progress','beyond_screen']
    .every((key) => Number(a?.[key]) === Number(b?.[key]));
}

/**
 * Explicit-consent guest migration coordinator.
 * The local guest records are never deleted or reassigned by this module.
 */
export function createGuestMigrationClient({
  store,
  getServices = initializeLocalFirebase,
  callableFactory = httpsCallable,
  documentFactory = doc,
  serverRead = getDocFromServer,
  snapshotBuilder = buildGuestMigrationSnapshot,
  chunker = chunkMigrationRecords,
  storage = createIndexedDbMigrationStorage(),
  cryptoImpl = globalThis.crypto
} = {}) {
  if (!store?.db || typeof store.save !== 'function') throw new TypeError('A MontiSprout store is required.');
  if (!storage || typeof storage.get !== 'function' || typeof storage.put !== 'function') throw new TypeError('Durable migration storage is required.');

  async function preview({ identity } = {}) {
    const uid = requireIdentity(identity);
    const guest = store.db.guestParentAccount;
    if (!guest || guest.account_status !== 'guest') throw new Error('NO_GUEST_SNAPSHOT');
    let pending = await storage.get();
    if (pending && pending.parentUid !== uid) throw new Error('MIGRATION_BELONGS_TO_DIFFERENT_PARENT');
    if (pending && pending.guestParentId !== guest.parent_id) {
      throw new Error('MIGRATION_GUEST_SOURCE_CHANGED');
    }
    if (pending?.status === 'VERIFIED') {
      return Object.freeze({ alreadyMigrated:true, counts:pending.counts, migrationId:pending.migrationId });
    }
    if (!pending) {
      const migrationId = cryptoImpl?.randomUUID?.();
      if (!migrationId) throw new Error('SECURE_UUID_UNAVAILABLE');
      const snapshot = await snapshotBuilder(store.db, { migrationId, cryptoImpl });
      const chunks = chunker(snapshot);
      pending = {
        status:'PREPARED', parentUid:uid, guestParentId:guest.parent_id, migrationId,
        chunks, digest:snapshot.manifest.digest,
        counts:snapshot.manifest.counts, expectedChunks:chunks.length,
        acceptedChunkIndexes:[], createdAt:new Date().toISOString()
      };
      // Persist the exact reviewed payload before asking the parent to authorize upload.
      await storage.put(pending);
    }
    return Object.freeze({
      alreadyMigrated:false,
      migrationId:pending.migrationId,
      counts:pending.counts,
      resumable:pending.status !== 'PREPARED'
    });
  }

  async function recover({ identity } = {}) {
    const uid = requireIdentity(identity);
    const guest = store.db.guestParentAccount;
    if (!guest || guest.account_status !== 'guest') throw new Error('NO_GUEST_SNAPSHOT');
    const existing = await storage.get();
    if (existing) {
      if (existing.parentUid !== uid) throw new Error('MIGRATION_BELONGS_TO_DIFFERENT_PARENT');
      if (existing.guestParentId !== guest.parent_id) throw new Error('MIGRATION_GUEST_SOURCE_CHANGED');
      return Object.freeze({ status:'LOCAL_PENDING', migrationId:existing.migrationId, counts:existing.counts });
    }
    const { functions } = getServices();
    const inspect = callableFactory(functions,'getGuestMigrationStatus',{timeout:CALLABLE_TIMEOUT_MS});
    const response = await inspect({});
    const server = response.data;
    if (server?.status === 'NONE') throw new Error('NO_SERVER_MIGRATION');
    if (!server || !['IN_PROGRESS','COMPLETED'].includes(server.status)
      || typeof server.migrationId !== 'string'
      || typeof server.payloadDigest !== 'string'
      || !/^[a-f0-9]{64}$/.test(server.payloadDigest)
      || server.schemaVersion !== 1
      || !Number.isInteger(server.expectedChunks) || server.expectedChunks < 0
      || !Array.isArray(server.acceptedChunkIndexes)) {
      throw new Error('MIGRATION_SERVER_STATUS_INVALID');
    }
    const snapshot = await snapshotBuilder(store.db,{migrationId:server.migrationId,cryptoImpl});
    const chunks = chunker(snapshot);
    if (snapshot.manifest.digest !== server.payloadDigest
      || !sameCounts(snapshot.manifest.counts,server.counts)
      || chunks.length !== server.expectedChunks) {
      throw new Error('MIGRATION_RECOVERY_SOURCE_MISMATCH');
    }
    const accepted = [...new Set(server.acceptedChunkIndexes)];
    if (accepted.some(index => !Number.isInteger(index) || index < 0 || index >= chunks.length)) {
      throw new Error('MIGRATION_SERVER_CHUNK_INDEX_INVALID');
    }
    const pending = {
      status:'UPLOADING', parentUid:uid, guestParentId:guest.parent_id,
      migrationId:server.migrationId, chunks, digest:server.payloadDigest,
      counts:server.counts, expectedChunks:server.expectedChunks,
      acceptedChunkIndexes:accepted, createdAt:new Date().toISOString(),
      recoveredAt:new Date().toISOString()
    };
    await storage.put(pending);
    return Object.freeze({
      status:'RECOVERED', migrationId:pending.migrationId,
      counts:pending.counts, acceptedChunks:accepted.length,
      totalChunks:pending.expectedChunks
    });
  }

  async function execute({ identity, consent, onProgress = () => {} } = {}) {
    if (consent !== true) throw new Error('EXPLICIT_PARENT_CONSENT_REQUIRED');
    const uid = requireIdentity(identity);
    const guest = store.db.guestParentAccount;
    if (!guest || guest.account_status !== 'guest') throw new Error('NO_GUEST_SNAPSHOT');

    let pending = await storage.get();
    // Bind the durable snapshot to both its original guest source and the
    // registered parent before accepting even a previously verified state.
    if (pending && pending.parentUid !== uid) throw new Error('MIGRATION_BELONGS_TO_DIFFERENT_PARENT');
    if (pending && pending.guestParentId !== guest.parent_id) throw new Error('MIGRATION_GUEST_SOURCE_CHANGED');
    if (!pending) throw new Error('MIGRATION_PREVIEW_REQUIRED');
    if (pending.status === 'VERIFIED') {
      return Object.freeze({ status:'VERIFIED', migrationId:pending.migrationId, counts:pending.counts });
    }
    if (!['PREPARED','UPLOADING'].includes(pending.status)) {
      throw new Error('MIGRATION_PENDING_STATE_INVALID');
    }

    const { functions, firestore } = getServices();
    const begin = callableFactory(functions,'beginGuestMigration',{timeout:CALLABLE_TIMEOUT_MS});
    const submit = callableFactory(functions,'submitGuestMigrationChunk',{timeout:CALLABLE_TIMEOUT_MS});
    const finalize = callableFactory(functions,'finalizeGuestMigration',{timeout:CALLABLE_TIMEOUT_MS});

    pending.status = 'UPLOADING';
    await storage.put(pending);
    const beginResult = await begin({
      migrationId:pending.migrationId,
      payloadDigest:pending.digest,
      counts:pending.counts,
      expectedChunks:pending.expectedChunks
    });
    if (!['IN_PROGRESS','COMPLETED'].includes(beginResult.data?.status)) {
      throw new Error('MIGRATION_BEGIN_NOT_CONFIRMED');
    }

    if (beginResult.data.status !== 'COMPLETED') {
      for (const chunk of pending.chunks) {
        const result = await submit({
          migrationId:pending.migrationId,
          chunkId:chunk.chunk_id,
          chunkIndex:chunk.chunk_index,
          recordType:chunk.record_type,
          records:chunk.records
        });
        if (!['accepted','already_accepted'].includes(result.data?.status)) {
          throw new Error('MIGRATION_CHUNK_NOT_CONFIRMED');
        }
        if (!pending.acceptedChunkIndexes.includes(chunk.chunk_index)) {
          pending.acceptedChunkIndexes.push(chunk.chunk_index);
          await storage.put(pending);
        }
        onProgress(Object.freeze({
          completed:pending.acceptedChunkIndexes.length,
          total:pending.expectedChunks
        }));
      }
      const finalResult = await finalize({ migrationId:pending.migrationId });
      if (finalResult.data?.status !== 'COMPLETED') throw new Error('MIGRATION_FINALIZATION_NOT_CONFIRMED');
    }

    const receiptRef = documentFactory(
      firestore,'parents',uid,'migrationReceipts',pending.migrationId
    );
    const receiptSnap = await serverRead(receiptRef);
    if (!receiptSnap.exists()) throw new Error('MIGRATION_SERVER_RECEIPT_MISSING');
    const receipt = receiptSnap.data();
    if (receipt.status !== 'COMPLETED'
      || receipt.payloadDigest !== pending.digest
      || receipt.serverVerifiedDigest !== pending.digest
      || receipt.schemaVersion !== 1
      || !sameCounts(receipt.counts,pending.counts)
      || !receipt.completedAt) {
      throw new Error('MIGRATION_SERVER_RECEIPT_MISMATCH');
    }

    pending.status = 'VERIFIED';
    pending.verifiedAt = new Date().toISOString();
    pending.serverReceipt = {
      migrationId:pending.migrationId,
      digest:pending.digest,
      counts:pending.counts,
      completedAt:receipt.completedAt.toDate?.()?.toISOString?.() || null
    };
    await storage.put(pending);
    return Object.freeze({ status:'VERIFIED', migrationId:pending.migrationId, counts:pending.counts });
  }

  return Object.freeze({ preview, recover, execute });
}

export function createDefaultGuestMigrationClient(store) {
  return createGuestMigrationClient({ store });
}

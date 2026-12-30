import { doc, getDocFromServer } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { buildGuestMigrationSnapshot, chunkMigrationRecords } from './guestMigrationSnapshot.js';
import { initializeLocalFirebase } from './firebase.js';

const CALLABLE_TIMEOUT_MS = 60_000;

function requireIdentity(identity) {
  if (!identity?.uid || identity.emailVerified !== true) {
    throw new Error('VERIFIED_PARENT_REQUIRED');
  }
  return identity.uid;
}

function persist(store) {
  if (typeof store?.save !== 'function') throw new TypeError('A persistent MontiSprout store is required.');
  store.save();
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
  cryptoImpl = globalThis.crypto
} = {}) {
  if (!store?.db || typeof store.save !== 'function') throw new TypeError('A MontiSprout store is required.');

  async function preview() {
    const guest = store.db.guestParentAccount;
    if (!guest || guest.account_status !== 'guest') throw new Error('NO_GUEST_SNAPSHOT');
    const pending = store.db.guestMigrationPending;
    if (pending?.status === 'VERIFIED') return Object.freeze({ alreadyMigrated:true, counts:pending.counts });
    const migrationId = pending?.migrationId || cryptoImpl?.randomUUID?.();
    if (!migrationId) throw new Error('SECURE_UUID_UNAVAILABLE');
    const snapshot = await snapshotBuilder(store.db, { migrationId, cryptoImpl });
    return Object.freeze({ alreadyMigrated:false, migrationId, counts:snapshot.manifest.counts });
  }

  async function execute({ identity, consent, onProgress = () => {} } = {}) {
    if (consent !== true) throw new Error('EXPLICIT_PARENT_CONSENT_REQUIRED');
    const uid = requireIdentity(identity);
    const guest = store.db.guestParentAccount;
    if (!guest || guest.account_status !== 'guest') throw new Error('NO_GUEST_SNAPSHOT');

    let pending = store.db.guestMigrationPending;
    if (pending?.status === 'VERIFIED') return Object.freeze({ status:'VERIFIED', counts:pending.counts });
    if (pending && pending.parentUid !== uid) throw new Error('MIGRATION_BELONGS_TO_DIFFERENT_PARENT');

    if (!pending) {
      const migrationId = cryptoImpl?.randomUUID?.();
      if (!migrationId) throw new Error('SECURE_UUID_UNAVAILABLE');
      const snapshot = await snapshotBuilder(store.db, { migrationId, cryptoImpl });
      const chunks = chunker(snapshot);
      pending = {
        status:'PREPARED', parentUid:uid, migrationId,
        snapshot, chunks, digest:snapshot.manifest.digest,
        counts:snapshot.manifest.counts, expectedChunks:chunks.length,
        acceptedChunkIndexes:[], createdAt:new Date().toISOString()
      };
      store.db.guestMigrationPending = pending;
      persist(store);
    }

    const { functions, firestore } = getServices();
    const begin = callableFactory(functions,'beginGuestMigration',{timeout:CALLABLE_TIMEOUT_MS});
    const submit = callableFactory(functions,'submitGuestMigrationChunk',{timeout:CALLABLE_TIMEOUT_MS});
    const finalize = callableFactory(functions,'finalizeGuestMigration',{timeout:CALLABLE_TIMEOUT_MS});

    pending.status = 'UPLOADING';
    persist(store);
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
          persist(store);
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
    persist(store);
    return Object.freeze({ status:'VERIFIED', migrationId:pending.migrationId, counts:pending.counts });
  }

  return Object.freeze({ preview, execute });
}

export function createDefaultGuestMigrationClient(store) {
  return createGuestMigrationClient({ store });
}

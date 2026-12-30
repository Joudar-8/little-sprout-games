import { createAccountDeletionService } from './accountDeletionService.js';
import { createCloudStorageDeletionLedger } from './cloudStorageDeletionLedger.js';
import { createFirestoreAccountPurger } from './firestoreAccountPurger.js';
import { createAccountDeletionRequestService, createFirestoreDeletionGate } from './accountDeletionRequestService.js';
import { runAccountDeletionRetryBatch } from './accountDeletionRetryWorker.js';

/**
 * Composes the deletion adapters without creating cloud resources or
 * registering callable/scheduled functions. Production wiring must supply
 * separately provisioned buckets and a privileged Admin SDK context.
 */
export function createAccountDeletionRuntime({
  ledgerBucket,
  tombstoneBucket,
  db,
  authAdmin,
  now = () => Date.now(),
  logger
}) {
  if (!db?.doc || typeof db.recursiveDelete !== 'function') {
    throw new TypeError('Firestore Admin database is required.');
  }
  if (typeof authAdmin?.deleteUser !== 'function') {
    throw new TypeError('Firebase Auth Admin adapter is required.');
  }

  const ledger = createCloudStorageDeletionLedger({ ledgerBucket, tombstoneBucket });
  const firestorePurger = createFirestoreAccountPurger(db);
  const deletionService = createAccountDeletionService({
    ledger,
    firestorePurger,
    authAdmin,
    now: () => new Date(now()).toISOString()
  });
  const deletionGate = createFirestoreDeletionGate({ db, serverTimestamp: () => new Date(now()) });
  const requestService = createAccountDeletionRequestService({
    ledger,
    deletionGate,
    parentProfileReader: {
      async get(uid) {
        const snapshot = await db.doc(`parents/${uid}`).get();
        return { exists: snapshot.exists, data: snapshot.data?.() ?? null };
      }
    },
    now
  });

  async function retryPending({ limit = 50 } = {}) {
    return runAccountDeletionRetryBatch({
      ledger,
      deletionService,
      limit,
      logger
    });
  }

  return Object.freeze({ ledger, deletionService, requestService, retryPending });
}

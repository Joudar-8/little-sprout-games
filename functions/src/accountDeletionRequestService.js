import { randomUUID } from 'node:crypto';

const MAX_AUTH_AGE_SECONDS = 300;
const UID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;

export class AccountDeletionRequestError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'AccountDeletionRequestError';
    this.code = code;
  }
}

/**
 * Validates recent Firebase authentication and verified-parent ownership
 * before writing a durable deletion request. It does not purge data.
 */
export function createAccountDeletionRequestService({
  ledger,
  parentProfileReader,
  deletionGate,
  now = () => Date.now(),
  maxAuthAgeSeconds = MAX_AUTH_AGE_SECONDS,
  createRequestId = randomUUID
}) {
  if (typeof ledger?.get !== 'function' || typeof ledger?.createRequest !== 'function'
    || typeof parentProfileReader?.get !== 'function') {
    throw new TypeError('Deletion ledger and parent profile reader are required.');
  }
  if (!Number.isInteger(maxAuthAgeSeconds) || maxAuthAgeSeconds < 30 || maxAuthAgeSeconds > 900) {
    throw new TypeError('Recent-authentication window must be between 30 and 900 seconds.');
  }

  async function request({ uid, emailVerified, authTime }) {
    if (typeof uid !== 'string' || !UID_PATTERN.test(uid)) {
      throw new AccountDeletionRequestError('invalid-argument', 'A valid authenticated parent UID is required.');
    }
    if (emailVerified !== true) {
      throw new AccountDeletionRequestError('permission-denied', 'A verified parent account is required.');
    }
    const nowSeconds = Math.floor(now() / 1000);
    if (!Number.isInteger(authTime) || authTime > nowSeconds + 5
      || nowSeconds - authTime > maxAuthAgeSeconds) {
      throw new AccountDeletionRequestError('failed-precondition', 'Recent sign-in is required before account deletion.');
    }

    // Read the durable workflow ledger before requiring the parent profile.
    // A legitimate retry may arrive after Firestore has already been purged but
    // before Firebase Auth deletion has completed.
    const existing = await ledger.get(uid);
    if (existing) {
      // Reconcile legacy/incomplete requests by restoring the Firestore write
      // gate before returning an already-pending deletion request.
      if (existing.status !== 'COMPLETED' && deletionGate) {
        const lock = await deletionGate.lock({
          uid,
          requestId: existing.requestId,
          requestedAt: existing.createdAt || new Date(now()).toISOString()
        });
        if (lock.requestId !== existing.requestId) {
          throw new AccountDeletionRequestError('failed-precondition', 'The Firestore deletion tombstone does not match the durable deletion request.');
        }
      }
      return { status: existing.status, requestId: existing.requestId, alreadyRequested: true };
    }

    // With a deletion gate, the transaction is the authoritative existence
    // check: it permits recovery from the permanent tombstone even after the
    // parent tree has been purged. A separate profile read would reintroduce
    // the post-purge retry failure and a time-of-check/time-of-use race.
    if (!deletionGate) {
      const parent = await parentProfileReader.get(uid);
      if (!parent?.exists || parent.data?.uid && parent.data.uid !== uid) {
        throw new AccountDeletionRequestError('not-found', 'The registered parent profile was not found.');
      }
    }

    let requestId = createRequestId();
    const createdAt = new Date(now()).toISOString();
    // Lock Firestore first. Every progress/migration writer checks this field
    // inside its own transaction, so the lock serializes against concurrent writes.
    if (deletionGate) {
      const lock = await deletionGate.lock({ uid, requestId, requestedAt: createdAt });
      requestId = lock.requestId;
    }
    try {
      const record = await ledger.createRequest({ uid, requestId, createdAt });
      return { status: record.status, requestId: record.requestId, alreadyRequested: false };
    } catch (error) {
      // Concurrent taps can both observe no request. If another invocation
      // wins the create-if-absent write, return its durable request instead
      // of exposing a transient conflict to the parent.
      if (error?.code !== 'already-exists') throw error;
      const winner = await ledger.get(uid);
      if (!winner) throw error;
      if (deletionGate) {
        const lock = await deletionGate.lock({
          uid,
          requestId: winner.requestId,
          requestedAt: winner.createdAt || createdAt
        });
        if (lock.requestId !== winner.requestId) {
          throw new AccountDeletionRequestError('failed-precondition', 'The Firestore deletion tombstone does not match the winning deletion request.');
        }
      }
      return { status: winner.status, requestId: winner.requestId, alreadyRequested: true };
    }
  }

  return Object.freeze({ request });
}

/**
 * Atomically closes the parent's write gate. If a prior invocation locked the
 * account but failed before writing the external ledger, retries reuse its ID.
 */
export function createFirestoreDeletionGate({ db, serverTimestamp = () => new Date() }) {
  if (!db?.doc || typeof db.runTransaction !== 'function') {
    throw new TypeError('A Firestore database with transactions is required.');
  }
  return Object.freeze({
    async lock({ uid, requestId, requestedAt }) {
      const parentRef = db.doc(`parents/${uid}`);
      // This top-level tombstone survives recursive deletion of parents/{uid}.
      // It also becomes the stable request-ID source if writing the external
      // workflow ledger fails after the Firestore transaction commits.
      const tombstoneRef = db.doc(`deletionRequests/${uid}`);
      return db.runTransaction(async tx => {
        const [parentSnap, tombstoneSnap] = await Promise.all([
          tx.get(parentRef),
          tx.get(tombstoneRef)
        ]);
        // After recursive deletion the parent document is expected to be
        // absent while the immutable Firestore tombstone remains. Allow retries
        // to reconcile the external ledger from that tombstone.
        if (!parentSnap.exists && !tombstoneSnap.exists) {
          throw new AccountDeletionRequestError('not-found', 'The registered parent profile was not found.');
        }
        const parent = parentSnap.exists ? parentSnap.data() : null;
        let canonicalRequestId = requestId;
        if (tombstoneSnap.exists) {
          canonicalRequestId = tombstoneSnap.data().requestId;
          if (typeof canonicalRequestId !== 'string' || !canonicalRequestId) {
            throw new AccountDeletionRequestError('failed-precondition', 'The account deletion tombstone is invalid.');
          }
        } else if (parent?.deletionStatus === 'REQUESTED') {
          // Recover an older parent-only lock by promoting its ID to the
          // durable tombstone before attempting the external ledger again.
          canonicalRequestId = parent.deletionRequestId;
          if (typeof canonicalRequestId !== 'string' || !canonicalRequestId) {
            throw new AccountDeletionRequestError('failed-precondition', 'The account deletion lock is incomplete.');
          }
        }
        if (parent?.deletionStatus === 'REQUESTED'
          && parent.deletionRequestId !== canonicalRequestId) {
          throw new AccountDeletionRequestError('failed-precondition', 'The parent deletion lock does not match the durable tombstone.');
        }
        if (parent?.deletionStatus && parent.deletionStatus !== 'ACTIVE' && parent.deletionStatus !== 'REQUESTED') {
          throw new AccountDeletionRequestError('failed-precondition', 'The account is already being deleted.');
        }
        if (!tombstoneSnap.exists) {
          tx.create(tombstoneRef, {
            requestId: canonicalRequestId,
            status: 'REQUESTED',
            requestedAt: serverTimestamp(),
            requestedAtIso: requestedAt,
            schemaVersion: 1
          });
        }
        if (parent && parent.deletionStatus !== 'REQUESTED') {
          tx.update(parentRef, {
            deletionStatus: 'REQUESTED',
            deletionRequestId: canonicalRequestId,
            deletionRequestedAt: serverTimestamp(),
            deletionRequestedAtIso: requestedAt
          });
        }
        return { requestId: canonicalRequestId, alreadyLocked: parent?.deletionStatus === 'REQUESTED' };
      });
    }
  });
}

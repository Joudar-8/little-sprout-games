const STATES = Object.freeze({
  REQUESTED: 'REQUESTED',
  TOMBSTONED: 'TOMBSTONED',
  FIRESTORE_PURGED: 'FIRESTORE_PURGED',
  AUTH_PURGED: 'AUTH_PURGED',
  COMPLETED: 'COMPLETED'
});

const NEXT = Object.freeze({
  REQUESTED: STATES.TOMBSTONED,
  TOMBSTONED: STATES.FIRESTORE_PURGED,
  FIRESTORE_PURGED: STATES.AUTH_PURGED,
  AUTH_PURGED: STATES.COMPLETED
});

export class AccountDeletionError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'AccountDeletionError';
    this.code = code;
  }
}

function validUid(uid) {
  return typeof uid === 'string' && /^[A-Za-z0-9_-]{1,128}$/.test(uid);
}

/**
 * Dependency-injected deletion orchestrator.
 *
 * Adapters are intentionally not supplied here. In particular, a production
 * ledger must be independent of Firestore backups. This module is not wired to
 * a callable and cannot delete an account until trusted adapters and auth
 * authorization have been separately implemented and reviewed.
 *
 * ledger contract:
 *   get(uid) -> record | null
 *   writeTombstone({uid, requestId, createdAt}) -> {verified: true}
 *   transition(uid, expectedState, nextState, metadata) -> record
 *
 * firestorePurger contract:
 *   purgeParentTree(uid)
 *   verifyParentTreeAbsent(uid) -> boolean
 *
 * authAdmin contract:
 *   deleteUser(uid); user-not-found is treated as an idempotent success.
 */
export function createAccountDeletionService({
  ledger,
  firestorePurger,
  authAdmin,
  now = () => new Date().toISOString()
}) {
  if (!ledger?.get || !ledger?.writeTombstone || !ledger?.transition
    || !firestorePurger?.purgeParentTree || !firestorePurger?.verifyParentTreeAbsent
    || !authAdmin?.deleteUser) {
    throw new TypeError('Deletion ledger, Firestore purger, and Auth admin adapters are required.');
  }

  async function process(uid) {
    if (!validUid(uid)) throw new AccountDeletionError('invalid-argument', 'A valid authenticated UID is required.');

    let record = await ledger.get(uid);
    if (!record) throw new AccountDeletionError('not-found', 'No deletion request exists for this account.');
    if (!Object.values(STATES).includes(record.status)) {
      throw new AccountDeletionError('failed-precondition', 'The deletion request has an unknown state.');
    }

    // Each external side effect is idempotent and its state transition is
    // persisted only after that side effect has been verified.
    if (record.status === STATES.REQUESTED) {
      const tombstone = await ledger.writeTombstone({
        uid,
        requestId: record.requestId,
        createdAt: record.createdAt || now()
      });
      if (tombstone?.verified !== true) {
        throw new AccountDeletionError('failed-precondition', 'The independent deletion tombstone was not verified.');
      }
      record = await ledger.transition(uid, STATES.REQUESTED, STATES.TOMBSTONED, {
        tombstonedAt: now()
      });
    }

    if (record.status === STATES.TOMBSTONED) {
      await firestorePurger.purgeParentTree(uid);
      const absent = await firestorePurger.verifyParentTreeAbsent(uid);
      if (absent !== true) {
        throw new AccountDeletionError('failed-precondition', 'Firestore account data is not fully purged.');
      }
      record = await ledger.transition(uid, STATES.TOMBSTONED, STATES.FIRESTORE_PURGED, {
        firestorePurgedAt: now()
      });
    }

    if (record.status === STATES.FIRESTORE_PURGED) {
      try {
        await authAdmin.deleteUser(uid);
      } catch (error) {
        if (error?.code !== 'auth/user-not-found') throw error;
      }
      record = await ledger.transition(uid, STATES.FIRESTORE_PURGED, STATES.AUTH_PURGED, {
        authPurgedAt: now()
      });
    }

    if (record.status === STATES.AUTH_PURGED) {
      record = await ledger.transition(uid, STATES.AUTH_PURGED, STATES.COMPLETED, {
        completedAt: now()
      });
    }

    if (record.status !== STATES.COMPLETED) {
      throw new AccountDeletionError('failed-precondition', 'Deletion did not reach a terminal state.');
    }
    return { status: STATES.COMPLETED, requestId: record.requestId };
  }

  return Object.freeze({ process });
}

export const accountDeletionStates = STATES;

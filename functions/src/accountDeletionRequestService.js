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

    const parent = await parentProfileReader.get(uid);
    if (!parent?.exists || parent.data?.uid && parent.data.uid !== uid) {
      throw new AccountDeletionRequestError('not-found', 'The registered parent profile was not found.');
    }

    const existing = await ledger.get(uid);
    if (existing) {
      if (existing.status === 'COMPLETED') {
        return { status: 'COMPLETED', requestId: existing.requestId, alreadyRequested: true };
      }
      return { status: existing.status, requestId: existing.requestId, alreadyRequested: true };
    }

    const requestId = createRequestId();
    const createdAt = new Date(now()).toISOString();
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
      return { status: winner.status, requestId: winner.requestId, alreadyRequested: true };
    }
  }

  return Object.freeze({ request });
}

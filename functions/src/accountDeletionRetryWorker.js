/**
 * Bounded, dependency-injected retry batch for nonterminal account deletions.
 * A scheduler can invoke this after the independent ledger and adapters have
 * been configured. This module itself creates no cloud resources and performs
 * no work at import time.
 */
export async function runAccountDeletionRetryBatch({
  ledger,
  deletionService,
  limit = 50,
  logger = { info() {}, warn() {} }
}) {
  if (typeof ledger?.listPending !== 'function'
    || typeof deletionService?.process !== 'function') {
    throw new TypeError('A pending-request ledger and deletion service are required.');
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new TypeError('Retry batch limit must be an integer from 1 to 100.');
  }

  const pending = await ledger.listPending({ limit });
  const results = [];
  for (const item of pending) {
    const uid = item?.uid;
    if (typeof uid !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(uid)) {
      logger.warn('Skipping malformed deletion ledger entry.');
      results.push({ status: 'SKIPPED_INVALID_ENTRY' });
      continue;
    }
    try {
      const result = await deletionService.process(uid);
      results.push({ uid, status: result.status });
      logger.info('Account deletion retry processed', { status: result.status });
    } catch (error) {
      // Do not log UID, email, child data, or raw provider errors.
      const code = typeof error?.code === 'string' ? error.code : 'internal';
      results.push({ uid, status: 'RETRY_PENDING', errorCode: code });
      logger.warn('Account deletion retry remains pending', { errorCode: code });
    }
  }
  return {
    scanned: pending.length,
    completed: results.filter(item => item.status === 'COMPLETED').length,
    retryPending: results.filter(item => item.status === 'RETRY_PENDING').length,
    skipped: results.filter(item => item.status === 'SKIPPED_INVALID_ENTRY').length,
    results
  };
}

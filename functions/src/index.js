import { initializeApp, getApps } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import { getStorage } from 'firebase-admin/storage';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { logger } from 'firebase-functions';
import { createProgressService, ProgressError } from './progressService.js';
import { createGuestMigrationService, MigrationError } from './guestMigrationService.js';
import { createAccountDeletionRuntime } from './accountDeletionRuntime.js';
import { AccountDeletionRequestError } from './accountDeletionRequestService.js';

// App Check remains enforced in every deployed environment. The explicit
// two-variable opt-out exists only for local callable integration tests because
// the Firebase Local Emulator Suite does not provide production App Check attestation.
const enforceCallableAppCheck = !(
  process.env.FUNCTIONS_EMULATOR === 'true'
  && process.env.MONTISPROUT_EMULATOR_SKIP_APPCHECK === 'true'
);

const adminApp = getApps().length ? getApps()[0] : initializeApp();
const db = getFirestore(adminApp);
const submit = createProgressService({
  db,
  serverTimestamp: () => FieldValue.serverTimestamp(),
  now: () => Date.now()
});

export const submitLearningSession = onCall({
  region: 'europe-west1',
  enforceAppCheck: enforceCallableAppCheck,
  maxInstances: 10,
  timeoutSeconds: 30,
  memory: '256MiB'
}, async (request) => {
  if (!request.auth) {
    throw new HttpsError('unauthenticated', 'Parent sign-in is required.');
  }
  if (request.auth.token.email_verified !== true) {
    throw new HttpsError('permission-denied', 'A verified parent email is required.');
  }
  try {
    const result = await submit(request.auth.uid, request.data);
    logger.info('Learning session processed', {
      eventId: result.eventId,
      outcome: result.status
    });
    return result;
  } catch (error) {
    if (error instanceof ProgressError) {
      const allowed = new Set([
        'invalid-argument', 'unauthenticated', 'permission-denied', 'already-exists'
      ]);
      const code = allowed.has(error.code) ? error.code : 'internal';
      logger.warn('Learning session rejected', {
        code,
        eventId: typeof request.data?.eventId === 'string' ? request.data.eventId : undefined
      });
      throw new HttpsError(code, error.message);
    }
    logger.error('Learning session processing failed', {
      eventId: typeof request.data?.eventId === 'string' ? request.data.eventId : undefined
    });
    throw new HttpsError('internal', 'The learning session could not be saved.');
  }
});

const guestMigration = createGuestMigrationService({
  db,
  serverTimestamp: () => FieldValue.serverTimestamp()
});

function requireVerifiedParent(request) {
  if (!request.auth) throw new HttpsError('unauthenticated', 'Parent sign-in is required.');
  if (request.auth.token.email_verified !== true) {
    throw new HttpsError('permission-denied', 'A verified parent email is required.');
  }
  return request.auth.uid;
}

function migrationCallableError(error) {
  if (error instanceof MigrationError) {
    const allowed = new Set([
      'invalid-argument','unauthenticated','permission-denied','already-exists',
      'failed-precondition','not-found','resource-exhausted'
    ]);
    return new HttpsError(allowed.has(error.code) ? error.code : 'internal', error.message);
  }
  logger.error('Guest migration request failed');
  return new HttpsError('internal', 'The guest progress migration could not be processed.');
}

export const getGuestMigrationStatus = onCall({
  region:'europe-west1', enforceAppCheck:enforceCallableAppCheck, maxInstances:5,
  timeoutSeconds:30, memory:'256MiB'
}, async request => {
  const uid = requireVerifiedParent(request);
  try { return await guestMigration.inspect(uid); }
  catch (error) { throw migrationCallableError(error); }
});

export const beginGuestMigration = onCall({
  region:'europe-west1', enforceAppCheck:enforceCallableAppCheck, maxInstances:5,
  timeoutSeconds:30, memory:'256MiB'
}, async request => {
  const uid = requireVerifiedParent(request);
  try { return await guestMigration.begin(uid, request.data); }
  catch (error) { throw migrationCallableError(error); }
});

export const submitGuestMigrationChunk = onCall({
  region:'europe-west1', enforceAppCheck:enforceCallableAppCheck, maxInstances:5,
  timeoutSeconds:60, memory:'512MiB'
}, async request => {
  const uid = requireVerifiedParent(request);
  try { return await guestMigration.submitChunk(uid, request.data); }
  catch (error) { throw migrationCallableError(error); }
});

export const finalizeGuestMigration = onCall({
  region:'europe-west1', enforceAppCheck:enforceCallableAppCheck, maxInstances:5,
  timeoutSeconds:60, memory:'512MiB'
}, async request => {
  const uid = requireVerifiedParent(request);
  try { return await guestMigration.finalize(uid, request.data); }
  catch (error) { throw migrationCallableError(error); }
});


// Account deletion is wired but remains inactive until two separately
// provisioned Cloud Storage buckets are configured. No bucket is created here.
let cachedDeletionRuntime;
function getAccountDeletionRuntime() {
  const ledgerBucketName = process.env.MONTISPROUT_DELETION_LEDGER_BUCKET;
  const tombstoneBucketName = process.env.MONTISPROUT_DELETION_TOMBSTONE_BUCKET;
  if (!ledgerBucketName || !tombstoneBucketName || ledgerBucketName === tombstoneBucketName) {
    const error = new Error('Secure account deletion storage is not configured.');
    error.code = 'failed-precondition';
    throw error;
  }
  if (!cachedDeletionRuntime) {
    cachedDeletionRuntime = createAccountDeletionRuntime({
      ledgerBucket: getStorage(adminApp).bucket(ledgerBucketName),
      tombstoneBucket: getStorage(adminApp).bucket(tombstoneBucketName),
      db,
      authAdmin: getAuth(adminApp),
      logger
    });
  }
  return cachedDeletionRuntime;
}

export const requestParentAccountDeletion = onCall({
  region: 'europe-west1',
  enforceAppCheck: enforceCallableAppCheck,
  consumeAppCheckToken: enforceCallableAppCheck,
  maxInstances: 3,
  timeoutSeconds: 30,
  memory: '256MiB'
}, async request => {
  const uid = requireVerifiedParent(request);
  if (enforceCallableAppCheck && request.app?.alreadyConsumed === true) {
    throw new HttpsError('unauthenticated', 'The App Check token has already been used.');
  }
  try {
    const runtime = getAccountDeletionRuntime();
    return await runtime.requestService.request({
      uid,
      emailVerified: request.auth.token.email_verified === true,
      authTime: request.auth.token.auth_time
    });
  } catch (error) {
    if (error instanceof AccountDeletionRequestError) {
      const allowed = new Set([
        'invalid-argument', 'permission-denied', 'failed-precondition', 'not-found'
      ]);
      throw new HttpsError(allowed.has(error.code) ? error.code : 'internal', error.message);
    }
    if (error?.code === 'failed-precondition') {
      throw new HttpsError('failed-precondition', 'Secure account deletion is not configured yet.');
    }
    logger.error('Parent account deletion request failed');
    throw new HttpsError('internal', 'The account deletion request could not be recorded.');
  }
});

export const retryPendingParentAccountDeletions = onSchedule({
  region: 'europe-west1',
  schedule: 'every 15 minutes',
  timeZone: 'Etc/UTC',
  maxInstances: 1,
  timeoutSeconds: 540,
  memory: '512MiB'
}, async () => {
  if (!process.env.MONTISPROUT_DELETION_LEDGER_BUCKET
    || !process.env.MONTISPROUT_DELETION_TOMBSTONE_BUCKET
    || process.env.MONTISPROUT_DELETION_LEDGER_BUCKET
      === process.env.MONTISPROUT_DELETION_TOMBSTONE_BUCKET) {
    logger.warn('Parent account deletion retry worker is disabled: storage buckets are not configured.');
    return;
  }
  try {
    const result = await getAccountDeletionRuntime().retryPending({ limit: 50 });
    logger.info('Parent account deletion retry batch finished', {
      scanned: result.scanned,
      completed: result.completed,
      retryPending: result.retryPending,
      skipped: result.skipped
    });
  } catch {
    logger.error('Parent account deletion retry batch failed.');
    throw new Error('Parent account deletion retry batch failed.');
  }
});

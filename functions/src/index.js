import { initializeApp, getApps } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';
import { createProgressService, ProgressError } from './progressService.js';
import { createGuestMigrationService, MigrationError } from './guestMigrationService.js';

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

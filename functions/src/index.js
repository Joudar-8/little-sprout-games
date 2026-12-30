import { initializeApp, getApps } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/v2/https';
import { logger } from 'firebase-functions';
import { createProgressService, ProgressError } from './progressService.js';

const adminApp = getApps().length ? getApps()[0] : initializeApp();
const db = getFirestore(adminApp);
const submit = createProgressService({
  db,
  serverTimestamp: () => FieldValue.serverTimestamp(),
  now: () => Date.now()
});

export const submitLearningSession = onCall({
  region: 'europe-west1',
  enforceAppCheck: true,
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

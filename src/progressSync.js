import {
  openProgressOutbox,
  recoverStaleInFlightEvents,
  listPendingLearningSessions,
  updateOutboxStatus,
  MAX_DELIVERY_ATTEMPTS
} from './progressOutbox.js';
import { initializeLocalFirebase } from './firebase.js';
import { httpsCallable } from 'firebase/functions';

const activeDrains = new Set();
const PERMANENT_FUNCTION_ERRORS = new Set([
  'functions/invalid-argument',
  'functions/unauthenticated',
  'functions/permission-denied',
  'functions/already-exists'
]);

function requireOwner(identity, store) {
  const parent = store.getParent?.();
  if (!identity?.uid || identity.emailVerified !== true
    || !store.firebaseAuthenticated
    || parent?.account_status !== 'registered'
    || parent.parent_id !== identity.uid) {
    throw new Error('A matching verified parent session is required for progress sync.');
  }
  return identity.uid;
}

function callableErrorCode(error) {
  return typeof error?.code === 'string' ? error.code : 'NETWORK_OR_SERVER_ERROR';
}

/**
 * Sends pending registered-parent sessions one at a time. Server receipt
 * creation and aggregate updates are authoritative; local progress is never
 * rolled back when a network attempt fails.
 */
export async function drainPendingLearningSessions({
  identity,
  store,
  indexedDBImpl = globalThis.indexedDB,
  sendEvent = null,
  now = Date.now()
}) {
  const parentUid = requireOwner(identity, store);
  if (activeDrains.has(parentUid)) return { skipped: 'already_running', accepted: 0, rejected: 0, pending: 0 };
  activeDrains.add(parentUid);
  let db;
  try {
    db = await openProgressOutbox(indexedDBImpl);
    await recoverStaleInFlightEvents(db, parentUid, { now });
    const children = new Set(store.getChildren()
      .filter((child) => child.parent_id === parentUid && child.cloud_synced === true)
      .map((child) => child.child_id));
    const events = await listPendingLearningSessions(db, parentUid, now);
    let submit = sendEvent;
    if (!submit) {
      const { functions } = initializeLocalFirebase();
      const callable = httpsCallable(functions, 'submitLearningSession');
      submit = async (event) => (await callable({
        schemaVersion: event.schemaVersion,
        eventId: event.eventId,
        childId: event.childId,
        gameId: event.gameId,
        categoryId: event.categoryId,
        learningLevel: event.learningLevel,
        starsEarned: event.starsEarned,
        durationSeconds: event.durationSeconds,
        completedAt: event.completedAt
      })).data;
    }

    let accepted = 0;
    let rejected = 0;
    let pending = 0;
    for (const event of events) {
      await updateOutboxStatus(db, event.eventId, parentUid, 'in_flight', {}, now);
      if (!children.has(event.childId)) {
        await updateOutboxStatus(db, event.eventId, parentUid, 'rejected', {
          errorCode: 'CHILD_PROFILE_NOT_AVAILABLE'
        }, now);
        rejected += 1;
        continue;
      }
      try {
        const result = await submit(event);
        if (!['accepted', 'already_accepted'].includes(result?.status)
          || result.eventId !== event.eventId) {
          throw Object.assign(new Error('Unexpected progress acceptance response.'), {
            code: 'functions/data-loss'
          });
        }
        await updateOutboxStatus(db, event.eventId, parentUid, 'accepted', {}, now);
        accepted += 1;
      } catch (error) {
        const code = callableErrorCode(error);
        if (PERMANENT_FUNCTION_ERRORS.has(code)) {
          await updateOutboxStatus(db, event.eventId, parentUid, 'rejected', { errorCode: code }, now);
          rejected += 1;
        } else if (event.attemptCount + 1 >= MAX_DELIVERY_ATTEMPTS) {
          await updateOutboxStatus(db, event.eventId, parentUid, 'rejected', {
            errorCode: 'MAX_ATTEMPTS_EXCEEDED'
          }, now);
          rejected += 1;
        } else {
          await updateOutboxStatus(db, event.eventId, parentUid, 'pending', { errorCode: code }, now);
          pending += 1;
        }
      }
    }
    return { accepted, rejected, pending };
  } finally {
    db?.close();
    activeDrains.delete(parentUid);
  }
}

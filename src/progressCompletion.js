import {
  createLearningSessionEvent,
  openProgressOutbox,
  enqueueLearningSession,
  listUnappliedLearningSessions,
  markLearningSessionLocallyApplied
} from './progressOutbox.js';

function assertRegisteredOwner(identity, store) {
  const parent = store.getParent?.();
  if (!identity?.uid || identity.emailVerified !== true
    || !store.firebaseAuthenticated
    || parent?.account_status !== 'registered'
    || parent.parent_id !== identity.uid) {
    throw new Error('A matching verified Firebase parent session is required.');
  }
  return identity.uid;
}

function categoryIdFor(game) {
  if (typeof game?.category !== 'string') throw new TypeError('A game category is required.');
  const value = game.category.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  if (!value) throw new TypeError('A valid game category is required.');
  return value;
}

function projectEventToStore(store, event) {
  const result = store.recordGameCompletion({
    childId: event.childId,
    gameId: event.gameId,
    category: event.categoryId,
    level: event.learningLevel,
    starsEarned: event.starsEarned,
    durationSeconds: event.durationSeconds,
    eventId: event.eventId,
    completedAt: event.completedAt
  });
  if (!['applied', 'already_applied'].includes(result?.status)) {
    throw new Error(result?.status === 'child_not_found'
      ? 'The learning event references a child profile that is not available locally.'
      : 'The local learning progress could not be saved.');
  }
  return result;
}

/**
 * Persist a registered-parent completion to the durable local outbox before
 * projecting it into the local progress store. The sync worker subsequently
 * submits the event to the regional callable; cloud access remains disabled
 * in release builds until a separately approved Firebase environment exists.
 */
export async function persistRegisteredGameCompletion({
  identity, store, child, game, durationSeconds, starsEarned = 3,
  indexedDBImpl = globalThis.indexedDB, now = Date.now()
}) {
  const parentUid = assertRegisteredOwner(identity, store);
  if (!child?.child_id || child.parent_id !== parentUid || child.cloud_synced !== true) {
    throw new Error('The child profile is not confirmed as belonging to this cloud parent.');
  }
  const completedAt = new Date(now).toISOString();
  const event = createLearningSessionEvent({
    parentUid,
    childId: child.child_id,
    gameId: game?.id,
    categoryId: categoryIdFor(game),
    learningLevel: child.age_level,
    starsEarned,
    durationSeconds,
    completedAt
  });
  const db = await openProgressOutbox(indexedDBImpl);
  try {
    await enqueueLearningSession(db, event, now);
    const projection = projectEventToStore(store, event);
    await markLearningSessionLocallyApplied(db, event.eventId, parentUid, completedAt);
    return { status: 'saved_locally_pending_cloud_sync', eventId: event.eventId, projection };
  } finally {
    db.close();
  }
}

/**
 * Replays outbox entries whose local progress projection was interrupted.
 * Events for profiles not currently returned by the authenticated cloud
 * profile list are retained untouched for later reconciliation.
 */
export async function recoverRegisteredGameCompletions({
  identity, store, indexedDBImpl = globalThis.indexedDB
}) {
  const parentUid = assertRegisteredOwner(identity, store);
  const allowedChildIds = new Set(
    store.getChildren().filter((child) => child.parent_id === parentUid && child.cloud_synced === true)
      .map((child) => child.child_id)
  );
  const db = await openProgressOutbox(indexedDBImpl);
  try {
    const pending = await listUnappliedLearningSessions(db, parentUid);
    let applied = 0;
    let retained = 0;
    for (const event of pending) {
      if (!allowedChildIds.has(event.childId)) {
        retained += 1;
        continue;
      }
      projectEventToStore(store, event);
      await markLearningSessionLocallyApplied(db, event.eventId, parentUid);
      applied += 1;
    }
    return { applied, retained };
  } finally {
    db.close();
  }
}

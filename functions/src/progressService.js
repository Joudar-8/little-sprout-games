import { createHash } from 'node:crypto';

const GAME_CATEGORIES = Object.freeze({
  1: 'language', 2: 'sensorial', 3: 'practical', 4: 'sensorial', 5: 'math',
  6: 'science', 7: 'logic', 8: 'logic', 9: 'sensorial', 10: 'logic',
  11: 'language', 12: 'math', 13: 'sensorial', 14: 'math', 15: 'practical',
  16: 'sensorial', 17: 'science', 18: 'logic', 19: 'practical', 20: 'math',
  21: 'practical', 22: 'sel', 23: 'math', 24: 'science', 25: 'sensorial',
  26: 'logic', 27: 'language', 28: 'practical', 29: 'logic', 30: 'practical',
  31: 'sensorial', 32: 'math', 33: 'language', 34: 'practical', 35: 'sel',
  36: 'science'
});
const ALLOWED_KEYS = new Set([
  'schemaVersion', 'eventId', 'childId', 'gameId', 'categoryId',
  'learningLevel', 'starsEarned', 'durationSeconds', 'completedAt'
]);

export class ProgressError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ProgressError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new ProgressError(code, message);
}

export function validateLearningSession(input, now = Date.now()) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    fail('invalid-argument', 'A learning session object is required.');
  }
  for (const key of Object.keys(input)) {
    if (!ALLOWED_KEYS.has(key)) fail('invalid-argument', 'The event contains unsupported fields.');
  }
  if (Object.keys(input).length !== ALLOWED_KEYS.size
    || [...ALLOWED_KEYS].some((key) => !(key in input))) {
    fail('invalid-argument', 'The event is missing required fields.');
  }
  if (input.schemaVersion !== 1) fail('invalid-argument', 'Unsupported event schema version.');
  if (typeof input.eventId !== 'string'
    || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.eventId)) {
    fail('invalid-argument', 'A UUID v4 event ID is required.');
  }
  if (typeof input.childId !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(input.childId)) {
    fail('invalid-argument', 'A valid child ID is required.');
  }
  if (!Number.isInteger(input.gameId) || !GAME_CATEGORIES[input.gameId]) {
    fail('invalid-argument', 'The game ID is not in the supported catalog.');
  }
  if (input.categoryId !== GAME_CATEGORIES[input.gameId]) {
    fail('invalid-argument', 'The category does not match the supported game catalog.');
  }
  if (!Number.isInteger(input.learningLevel) || input.learningLevel < 1 || input.learningLevel > 3) {
    fail('invalid-argument', 'The learning level must be between 1 and 3.');
  }
  if (!Number.isInteger(input.starsEarned) || input.starsEarned < 0 || input.starsEarned > 3) {
    fail('invalid-argument', 'Stars earned must be between 0 and 3.');
  }
  if (!Number.isInteger(input.durationSeconds) || input.durationSeconds < 1 || input.durationSeconds > 3600) {
    fail('invalid-argument', 'Session duration must be between 1 and 3600 seconds.');
  }
  if (typeof input.completedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(input.completedAt)) {
    fail('invalid-argument', 'Completion time must be an ISO UTC timestamp.');
  }
  const completedMs = Date.parse(input.completedAt);
  if (!Number.isFinite(completedMs) || new Date(completedMs).toISOString() !== input.completedAt
    || completedMs < now - 7 * 24 * 60 * 60 * 1000
    || completedMs > now + 5 * 60 * 1000) {
    fail('invalid-argument', 'Completion time is outside the accepted time window.');
  }
  return Object.freeze({
    schemaVersion: 1,
    eventId: input.eventId.toLowerCase(),
    childId: input.childId,
    gameId: input.gameId,
    categoryId: input.categoryId,
    learningLevel: input.learningLevel,
    starsEarned: input.starsEarned,
    durationSeconds: input.durationSeconds,
    completedAt: input.completedAt
  });
}

function digestEvent(event) {
  const canonical = JSON.stringify([
    event.schemaVersion, event.eventId, event.childId, event.gameId,
    event.categoryId, event.learningLevel, event.starsEarned,
    event.durationSeconds, event.completedAt
  ]);
  return createHash('sha256').update(canonical).digest('hex');
}

function utcDateKey(isoTimestamp) {
  return isoTimestamp.slice(0, 10);
}

function nextAggregate(existing, event, serverAcceptedAt) {
  const current = existing || {};
  const categoryCounts = { ...(current.categoryCounts || {}) };
  const gameCounts = { ...(current.gameCounts || {}) };
  categoryCounts[event.categoryId] = (categoryCounts[event.categoryId] || 0) + 1;
  gameCounts[String(event.gameId)] = (gameCounts[String(event.gameId)] || 0) + 1;
  return {
    sessionsCompleted: (current.sessionsCompleted || 0) + 1,
    starsEarned: (current.starsEarned || 0) + event.starsEarned,
    totalDurationSeconds: (current.totalDurationSeconds || 0) + event.durationSeconds,
    categoryCounts,
    gameCounts,
    lastCompletedAt: event.completedAt,
    updatedAt: serverAcceptedAt
  };
}

/**
 * Injected Firestore service; kept separate from Firebase SDK so its
 * authorization, idempotency, and atomic projection logic can be unit tested.
 */
export function createProgressService({ db, serverTimestamp = () => new Date(), now = () => Date.now() }) {
  if (!db || typeof db.doc !== 'function' || typeof db.runTransaction !== 'function') {
    throw new TypeError('A Firestore-compatible database is required.');
  }

  return async function submitLearningSession(parentUid, rawEvent) {
    if (typeof parentUid !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(parentUid)) {
      fail('unauthenticated', 'A valid authenticated parent UID is required.');
    }
    const event = validateLearningSession(rawEvent, now());
    const digest = digestEvent(event);
    const root = `parents/${parentUid}/children/${event.childId}`;
    const parentRef = db.doc(`parents/${parentUid}`);
    const deletionRef = db.doc(`deletionRequests/${parentUid}`);
    const childRef = db.doc(root);
    const sessionRef = db.doc(`${root}/sessions/${event.eventId}`);
    const dailyRef = db.doc(`${root}/dailyActivity/${utcDateKey(event.completedAt)}`);
    const gameRef = db.doc(`${root}/gameProgress/${event.gameId}`);

    return db.runTransaction(async (transaction) => {
      const [parentSnap, deletionSnap, childSnap, sessionSnap, dailySnap, gameSnap] = await Promise.all([
        transaction.get(parentRef),
        transaction.get(deletionRef),
        transaction.get(childRef),
        transaction.get(sessionRef),
        transaction.get(dailyRef),
        transaction.get(gameRef)
      ]);
      if (!parentSnap.exists) fail('permission-denied', 'The parent profile does not exist.');
      if (deletionSnap.exists) fail('failed-precondition', 'This parent account has a deletion tombstone.');
      if (parentSnap.data().deletionStatus && parentSnap.data().deletionStatus !== 'ACTIVE') {
        fail('failed-precondition', 'This parent account is locked for deletion.');
      }
      if (!childSnap.exists) fail('permission-denied', 'The child profile does not belong to this parent.');
      if (sessionSnap.exists) {
        if (sessionSnap.data().payloadDigest === digest) {
          return { status: 'already_accepted', eventId: event.eventId };
        }
        fail('already-exists', 'This event ID was previously used with a different payload.');
      }

      const acceptedAt = serverTimestamp();
      const daily = nextAggregate(dailySnap.exists ? dailySnap.data() : null, event, acceptedAt);
      const game = gameSnap.exists ? gameSnap.data() : {};
      transaction.create(sessionRef, {
        ...event,
        payloadDigest: digest,
        acceptedAt
      });
      transaction.set(dailyRef, daily);
      transaction.set(gameRef, {
        gameId: event.gameId,
        categoryId: event.categoryId,
        sessionsCompleted: (game.sessionsCompleted || 0) + 1,
        starsEarned: (game.starsEarned || 0) + event.starsEarned,
        totalDurationSeconds: (game.totalDurationSeconds || 0) + event.durationSeconds,
        lastCompletedAt: event.completedAt,
        updatedAt: acceptedAt
      });
      return { status: 'accepted', eventId: event.eventId };
    });
  };
}

export const supportedGameCategories = GAME_CATEGORIES;

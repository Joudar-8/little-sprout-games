import { createHash } from 'node:crypto';

const TYPES = new Set(['children', 'sessions', 'game_progress', 'beyond_screen']);
const COUNTS = ['children', 'sessions', 'game_progress', 'beyond_screen'];
const LANGUAGES = new Set(['en-US', 'en-GB', 'ar', 'de-DE', 'fr-FR', 'sk-SK', 'cs-CZ', 'hu-HU']);
const CATEGORIES = {
  1:'language',2:'sensorial',3:'practical',4:'sensorial',5:'math',6:'science',
  7:'logic',8:'logic',9:'sensorial',10:'logic',11:'language',12:'math',
  13:'sensorial',14:'math',15:'practical',16:'sensorial',17:'science',18:'logic',
  19:'practical',20:'math',21:'practical',22:'sel',23:'math',24:'science',
  25:'sensorial',26:'logic',27:'language',28:'practical',29:'logic',30:'practical',
  31:'sensorial',32:'math',33:'language',34:'practical',35:'sel',36:'science'
};
const MAX_CHUNK_BYTES = 180 * 1024;
const MAX_CHUNK_RECORDS = 100;

export class MigrationError extends Error {
  constructor(code, message) { super(message); this.name = 'MigrationError'; this.code = code; }
}
function fail(code, message) { throw new MigrationError(code, message); }
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k => [k, canonical(value[k])]));
  return value;
}
function json(value) { return JSON.stringify(canonical(value)); }
function hash(value) { return createHash('sha256').update(typeof value === 'string' ? value : json(value)).digest('hex'); }
function id(value, field) {
  if (typeof value !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(value)) fail('invalid-argument', `Invalid ${field}.`);
  return value;
}
function uuid(value) {
  if (typeof value !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)) fail('invalid-argument', 'A UUID v4 migration ID is required.');
  return value.toLowerCase();
}
function countMap(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)
    || Object.keys(value).some(k => !COUNTS.includes(k))) fail('invalid-argument', 'Invalid migration counts.');
  const result = {};
  for (const key of COUNTS) {
    const n = value[key];
    if (!Number.isInteger(n) || n < 0 || n > 100000) fail('invalid-argument', 'Invalid migration counts.');
    result[key] = n;
  }
  return result;
}
function validLocale(v) { return LANGUAGES.has(v); }
function normalizeRecord(type, raw, childIds) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) fail('invalid-argument', 'Invalid migration record.');
  if (type === 'children') {
    const allowed = ['child_id','nickname','age_level','interface_language','learning_language','audio_language','created_at','schema_version'];
    if (Object.keys(raw).some(k => !allowed.includes(k)) || Object.keys(raw).length !== allowed.length) fail('invalid-argument','Invalid child fields.');
    const childId = id(raw.child_id, 'child ID');
    if (typeof raw.nickname !== 'string' || raw.nickname.trim().length < 1 || raw.nickname.length > 24
      || !Number.isInteger(raw.age_level) || raw.age_level < 1 || raw.age_level > 3
      || !validLocale(raw.interface_language) || !validLocale(raw.learning_language) || !validLocale(raw.audio_language)
      || raw.schema_version !== 1 || typeof raw.created_at !== 'string' || !Number.isFinite(Date.parse(raw.created_at))) fail('invalid-argument','Invalid child profile.');
    return { child_id: childId, nickname: raw.nickname.trim(), age_level: raw.age_level,
      interface_language: raw.interface_language, learning_language: raw.learning_language,
      audio_language: raw.audio_language, created_at: new Date(raw.created_at).toISOString(), schema_version: 1 };
  }
  if (!childIds.has(raw.child_id)) fail('invalid-argument','Migration record references an unknown child.');
  if (type === 'sessions') {
    const allowed = ['event_id','original_record_id','child_id','game_id','category_id','level','stars','duration_seconds','completed_at'];
    if (Object.keys(raw).some(k => !allowed.includes(k)) || Object.keys(raw).length !== allowed.length) fail('invalid-argument','Invalid session fields.');
    const game = raw.game_id;
    if (typeof raw.event_id !== 'string' || !/^[a-f0-9]{64}$/.test(raw.event_id)
      || typeof raw.original_record_id !== 'string' || !raw.original_record_id.trim() || raw.original_record_id.length > 160
      || !Number.isInteger(game) || !CATEGORIES[game] || raw.category_id !== CATEGORIES[game]
      || !Number.isInteger(raw.level) || raw.level < 1 || raw.level > 3
      || !Number.isInteger(raw.stars) || raw.stars < 0 || raw.stars > 3
      || !Number.isInteger(raw.duration_seconds) || raw.duration_seconds < 1 || raw.duration_seconds > 3600
      || typeof raw.completed_at !== 'string' || !Number.isFinite(Date.parse(raw.completed_at))) fail('invalid-argument','Invalid learning session.');
    return { ...raw, completed_at: new Date(raw.completed_at).toISOString() };
  }
  if (type === 'game_progress') {
    const allowed = ['child_id','game_id','category_id','progress','stars','completion_status','play_count','total_seconds','last_played','updated_at','schema_version'];
    if (Object.keys(raw).some(k => !allowed.includes(k)) || Object.keys(raw).length !== allowed.length) fail('invalid-argument','Invalid game progress fields.');
    if (!Number.isInteger(raw.game_id) || !CATEGORIES[raw.game_id] || raw.category_id !== CATEGORIES[raw.game_id]
      || !Number.isInteger(raw.progress) || raw.progress < 0 || raw.progress > 100
      || !Number.isInteger(raw.stars) || raw.stars < 0 || raw.stars > 1000000
      || !Number.isInteger(raw.play_count) || raw.play_count < 0 || raw.play_count > 10000000
      || !Number.isInteger(raw.total_seconds) || raw.total_seconds < 0 || raw.total_seconds > 315360000
      || typeof raw.completion_status !== 'string' || raw.completion_status.length > 32
      || raw.schema_version !== 1 || !Number.isFinite(Date.parse(raw.last_played)) || !Number.isFinite(Date.parse(raw.updated_at))) fail('invalid-argument','Invalid game progress.');
    return { ...raw, last_played: new Date(raw.last_played).toISOString(), updated_at: new Date(raw.updated_at).toISOString() };
  }
  if (type === 'beyond_screen') {
    const allowed = ['child_id','activity_id','completed_at','schema_version'];
    if (Object.keys(raw).some(k => !allowed.includes(k)) || Object.keys(raw).length !== allowed.length
      || typeof raw.activity_id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(raw.activity_id)
      || raw.schema_version !== 1 || !Number.isFinite(Date.parse(raw.completed_at))) fail('invalid-argument','Invalid offline activity.');
    return { ...raw, completed_at: new Date(raw.completed_at).toISOString() };
  }
  fail('invalid-argument','Unsupported migration record type.');
}

export function createGuestMigrationService({ db, serverTimestamp = () => new Date(), maxChunks = 40 }) {
  if (!db?.doc || !db?.runTransaction) throw new TypeError('A Firestore-compatible database is required.');
  function refs(uid, migrationId) {
    const root = `parents/${uid}/migrationReceipts/${migrationId}`;
    return { receipt: db.doc(root), chunks: db.collection(`${root}/chunks`) };
  }
  async function inspect(uid) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid || '')) fail('unauthenticated','Parent authentication is required.');
    const parentSnap = await db.doc(`parents/${uid}`).get();
    if (!parentSnap.exists) fail('failed-precondition','The parent profile was not found.');
    const migrationId = parentSnap.data().guestMigrationId;
    if (!migrationId) return { status:'NONE' };
    uuid(migrationId);
    const { receipt, chunks } = refs(uid, migrationId);
    const [receiptSnap, chunkSnap] = await Promise.all([receipt.get(), chunks.get()]);
    if (!receiptSnap.exists) fail('failed-precondition','The parent migration lock has no matching receipt.');
    const manifest = receiptSnap.data();
    if (!['IN_PROGRESS','COMPLETED'].includes(manifest.status)) {
      fail('failed-precondition','The server migration state is not recoverable.');
    }
    if (!Number.isInteger(manifest.expectedChunks) || manifest.expectedChunks < 0
      || manifest.expectedChunks > maxChunks || !/^[a-f0-9]{64}$/.test(manifest.payloadDigest || '')) {
      fail('failed-precondition','The server migration manifest is invalid.');
    }
    let declaredCounts;
    let declaredAcceptedCounts;
    try {
      declaredCounts = countMap(manifest.counts);
      declaredAcceptedCounts = countMap(manifest.acceptedCounts);
    } catch {
      fail('failed-precondition','The server migration manifest counts are invalid.');
    }
    const totalRecords = Object.values(declaredCounts).reduce((sum,value) => sum + value, 0);
    if (manifest.schemaVersion !== 1
      || (totalRecords === 0 ? manifest.expectedChunks !== 0
        : manifest.expectedChunks < 1 || totalRecords < manifest.expectedChunks
          || totalRecords > manifest.expectedChunks * MAX_CHUNK_RECORDS)) {
      fail('failed-precondition','The server migration manifest is inconsistent.');
    }
    if (chunkSnap.size > manifest.expectedChunks) {
      fail('failed-precondition','The server migration contains too many accepted chunks.');
    }
    const acceptedChunkIndexes = [];
    const seenIndexes = new Set();
    const observedCounts = { children:0,sessions:0,game_progress:0,beyond_screen:0 };
    for (const chunkDoc of chunkSnap.docs) {
      const chunk = chunkDoc.data();
      const index = chunk.chunkIndex;
      if (!Number.isInteger(index) || index < 0 || index >= manifest.expectedChunks
        || seenIndexes.has(index)
        || chunkDoc.id !== `${migrationId}-${String(index).padStart(4, '0')}`
        || !TYPES.has(chunk.recordType)
        || !Array.isArray(chunk.records) || chunk.records.length < 1
        || chunk.records.length > MAX_CHUNK_RECORDS
        || chunk.recordCount !== chunk.records.length
        || typeof chunk.digest !== 'string'
        || hash({ recordType:chunk.recordType, records:chunk.records }) !== chunk.digest) {
        fail('failed-precondition','The server migration contains an invalid or inconsistent chunk.');
      }
      observedCounts[chunk.recordType] += chunk.recordCount;
      if (observedCounts[chunk.recordType] > declaredCounts[chunk.recordType]) {
        fail('failed-precondition','Accepted migration chunks exceed the declared record counts.');
      }
      seenIndexes.add(index);
      acceptedChunkIndexes.push(index);
    }
    if (json(observedCounts) !== json(declaredAcceptedCounts)
      || (manifest.status === 'COMPLETED'
        && (json(observedCounts) !== json(declaredCounts)
          || chunkSnap.size !== manifest.expectedChunks))) {
      fail('failed-precondition','The server migration accepted counts do not match its chunks.');
    }
    acceptedChunkIndexes.sort((a,b) => a-b);
    return {
      status:manifest.status,
      migrationId,
      payloadDigest:manifest.payloadDigest,
      counts:manifest.counts,
      expectedChunks:manifest.expectedChunks,
      acceptedChunkIndexes,
      schemaVersion:manifest.schemaVersion
    };
  }

  async function begin(uid, input) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid || '')) fail('unauthenticated','Parent authentication is required.');
    const migrationId = uuid(input?.migrationId);
    const counts = countMap(input?.counts);
    const totalRecords = Object.values(counts).reduce((sum,value) => sum + value, 0);
    if (!Number.isInteger(input?.expectedChunks) || input.expectedChunks < 0 || input.expectedChunks > maxChunks
      || (totalRecords === 0 ? input.expectedChunks !== 0 : input.expectedChunks < 1 || totalRecords < input.expectedChunks || totalRecords > input.expectedChunks * MAX_CHUNK_RECORDS)
      || typeof input?.payloadDigest !== 'string' || !/^[a-f0-9]{64}$/.test(input.payloadDigest)) fail('invalid-argument','Invalid migration manifest.');
    const { receipt } = refs(uid, migrationId);
    const parentRef = db.doc(`parents/${uid}`);
    const deletionRef = db.doc(`deletionRequests/${uid}`);
    return db.runTransaction(async tx => {
      const [parentSnap, deletionSnap, snap] = await Promise.all([tx.get(parentRef), tx.get(deletionRef), tx.get(receipt)]);
      if (deletionSnap.exists) fail('failed-precondition','This parent account has a deletion tombstone.');
      if (!parentSnap.exists) fail('failed-precondition','The verified parent profile must exist before migration.');
      const parent = parentSnap.data();
      if (parent.deletionStatus && parent.deletionStatus !== 'ACTIVE') fail('failed-precondition','This parent account is locked for deletion.');
      if (parent.guestMigrationId && parent.guestMigrationId !== migrationId) {
        fail('already-exists','This parent account already has a guest migration bound to it.');
      }
      const manifest = { payloadDigest: input.payloadDigest, counts, expectedChunks: input.expectedChunks, schemaVersion: 1 };
      if (snap.exists) {
        const old = snap.data();
        if (old.payloadDigest !== manifest.payloadDigest || old.expectedChunks !== manifest.expectedChunks
          || json(old.counts) !== json(counts)) fail('already-exists','Migration ID was reused with a different manifest.');
        return { status: old.status, migrationId };
      }
      tx.create(receipt, { ...manifest, status: 'IN_PROGRESS', acceptedCounts: { children:0,sessions:0,game_progress:0,beyond_screen:0 },
        createdAt: serverTimestamp(), completedAt: null });
      tx.update(parentRef,{guestMigrationId:migrationId,guestMigrationStartedAt:serverTimestamp()});
      return { status: 'IN_PROGRESS', migrationId };
    });
  }
  async function submitChunk(uid, input) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid || '')) fail('unauthenticated','Parent authentication is required.');
    const migrationId = uuid(input?.migrationId);
    const chunkId = id(input?.chunkId, 'chunk ID');
    const type = input?.recordType;
    if (!TYPES.has(type) || !Number.isInteger(input?.chunkIndex) || input.chunkIndex < 0 || input.chunkIndex >= maxChunks
      || !Array.isArray(input?.records) || input.records.length < 1 || input.records.length > MAX_CHUNK_RECORDS) fail('invalid-argument','Invalid migration chunk.');
    if (Buffer.byteLength(json(input.records), 'utf8') > MAX_CHUNK_BYTES) fail('invalid-argument','Migration chunk exceeds the size limit.');
    const { receipt, chunks } = refs(uid, migrationId);
    const chunkRef = chunks.doc(chunkId);
    const digest = hash({ recordType: type, records: input.records });
    const parentRef = db.doc(`parents/${uid}`);
    const deletionRef = db.doc(`deletionRequests/${uid}`);
    return db.runTransaction(async tx => {
      const [parentSnap, deletionSnap, receiptSnap] = await Promise.all([tx.get(parentRef), tx.get(deletionRef), tx.get(receipt)]);
      if (deletionSnap.exists) fail('failed-precondition','This parent account has a deletion tombstone.');
      if (!parentSnap.exists) fail('failed-precondition','The parent profile was not found.');
      if (parentSnap.data().deletionStatus && parentSnap.data().deletionStatus !== 'ACTIVE') fail('failed-precondition','This parent account is locked for deletion.');
      if (!receiptSnap.exists) fail('failed-precondition','Migration manifest was not found.');
      const manifest = receiptSnap.data();
      const existing = await tx.get(chunkRef);
      if (existing.exists) {
        if (existing.data().digest !== digest) fail('already-exists','Chunk ID was reused with different content.');
        return { status:'already_accepted', chunkId };
      }
      if (manifest.status !== 'IN_PROGRESS') fail('failed-precondition','Migration is not accepting new chunks.');
      if (input.chunkIndex >= manifest.expectedChunks) fail('invalid-argument','Chunk index exceeds the manifest.');
      const accepted = manifest.acceptedCounts || {};
      const currentTypeCount = accepted[type] || 0;
      if (currentTypeCount + input.records.length > manifest.counts[type]) fail('invalid-argument','Chunk exceeds the declared record count.');
      if (chunkId !== `${migrationId}-${String(input.chunkIndex).padStart(4, '0')}`) fail('invalid-argument','Chunk ID does not match its index.');
      if (input.chunkIndex > 0) {
        const priorRef = chunks.doc(`${migrationId}-${String(input.chunkIndex - 1).padStart(4, '0')}`);
        const prior = await tx.get(priorRef);
        if (!prior.exists) fail('failed-precondition','Migration chunks must be submitted in order.');
      }
      const rawChildIds = type === 'children'
        ? input.records.map(record => id(record?.child_id, 'child ID'))
        : [...new Set(input.records.map(record => id(record?.child_id, 'child ID')))];
      const childIds = new Set(rawChildIds);
      if (childIds.size !== rawChildIds.length && type === 'children') fail('invalid-argument','Duplicate child IDs in migration chunk.');
      const normalized = input.records.map(record => normalizeRecord(type, record, childIds));
      const bytes = Buffer.byteLength(json(normalized), 'utf8');
      if (bytes > MAX_CHUNK_BYTES) fail('invalid-argument','Normalized migration chunk exceeds the size limit.');

      const childRefs = type === 'children'
        ? normalized.map(record => db.doc(`parents/${uid}/children/${record.child_id}`))
        : [...childIds].map(childId => db.doc(`parents/${uid}/children/${childId}`));
      const childSnaps = await Promise.all(childRefs.map(ref => tx.get(ref)));
      if (type !== 'children' && childSnaps.some(snap => !snap.exists)) fail('failed-precondition','A migrated record references a child that has not been accepted yet.');

      let recordRefs = [];
      if (type === 'sessions') recordRefs = normalized.map(record => db.doc(`parents/${uid}/children/${record.child_id}/sessions/${record.event_id}`));
      if (type === 'game_progress') recordRefs = normalized.map(record => db.doc(`parents/${uid}/children/${record.child_id}/gameProgress/${record.game_id}`));
      if (type === 'beyond_screen') recordRefs = normalized.map(record => db.doc(`parents/${uid}/children/${record.child_id}/beyondScreen/${record.activity_id}`));
      const recordSnaps = await Promise.all(recordRefs.map(ref => tx.get(ref)));

      // A record may be accepted only once per migration, even if a malicious
      // or buggy client places the same logical record in different chunks.
      const migrationRecordKeys = normalized.map(record => {
        let recordIdentity;
        if (type === 'children') recordIdentity = { childId:record.child_id };
        else if (type === 'sessions') recordIdentity = { eventId:record.event_id };
        else if (type === 'game_progress') recordIdentity = { childId:record.child_id, gameId:record.game_id };
        else recordIdentity = { childId:record.child_id, activityId:record.activity_id };
        // Hash the typed tuple rather than concatenating user-controlled IDs:
        // child/activity strings may contain underscores and must not collide.
        return hash({ recordType:type, ...recordIdentity });
      });
      if (new Set(migrationRecordKeys).size !== migrationRecordKeys.length) {
        fail('already-exists','A migration chunk contains duplicate logical records.');
      }
      const migrationRecordRefs = migrationRecordKeys.map(key =>
        receipt.collection('records').doc(`${type}_${key}`)
      );
      const migrationRecordSnaps = await Promise.all(migrationRecordRefs.map(ref => tx.get(ref)));
      if (migrationRecordSnaps.some(snap => snap.exists)) {
        fail('already-exists','A logical record was already accepted in another migration chunk.');
      }

      const dailyGroups = new Map();
      if (type === 'sessions') {
        for (let i=0;i<normalized.length;i++) if (!recordSnaps[i].exists) {
          const event = normalized[i];
          const date = event.completed_at.slice(0,10);
          const key = `${event.child_id}/${date}`;
          if (!dailyGroups.has(key)) dailyGroups.set(key,{childId:event.child_id,date,sessions:[]});
          dailyGroups.get(key).sessions.push(event);
        }
      }
      const dailyEntries = [...dailyGroups.values()];
      const dailyRefs = dailyEntries.map(group => db.doc(`parents/${uid}/children/${group.childId}/dailyActivity/${group.date}`));
      const dailySnaps = await Promise.all(dailyRefs.map(ref => tx.get(ref)));

      if (type === 'children') {
        for (let i=0;i<normalized.length;i++) {
          const child = normalized[i], snap = childSnaps[i];
          const expected = { nickname:child.nickname, ageLevel:child.age_level,
            interfaceLanguage:child.interface_language, learningLanguage:child.learning_language,
            audioLanguage:child.audio_language, createdAt:new Date(child.created_at), schemaVersion:1 };
          if (snap.exists) {
            const actual = snap.data();
            for (const [key,value] of Object.entries(expected)) {
              const found = actual[key];
              const equal = value instanceof Date ? found?.toDate?.().getTime() === value.getTime() : found === value;
              if (!equal) fail('already-exists','A child profile ID conflicts with an existing cloud profile.');
            }
          }
        }
      }
      if (type === 'sessions') for (let i=0;i<normalized.length;i++) {
        const snap = recordSnaps[i], event = normalized[i], eventDigest = hash(event);
        if (snap.exists && snap.data().payloadDigest !== eventDigest) fail('already-exists','A migrated session ID conflicts with existing cloud data.');
      }

      // All transaction reads are complete. Apply the accepted records and immutable chunk ledger atomically.
      if (type === 'children') for (let i=0;i<normalized.length;i++) if (!childSnaps[i].exists) {
        const child = normalized[i];
        tx.create(childRefs[i], { nickname:child.nickname, ageLevel:child.age_level,
          interfaceLanguage:child.interface_language, learningLanguage:child.learning_language,
          audioLanguage:child.audio_language, createdAt:new Date(child.created_at),
          updatedAt:serverTimestamp(), schemaVersion:1 });
      }
      if (type === 'sessions') {
        for (let i=0;i<normalized.length;i++) if (!recordSnaps[i].exists) {
          const event = normalized[i];
          tx.create(recordRefs[i], { schemaVersion:1, eventId:event.event_id, childId:event.child_id,
            gameId:event.game_id, categoryId:event.category_id, learningLevel:event.level,
            starsEarned:event.stars, durationSeconds:event.duration_seconds,
            completedAt:event.completed_at, payloadDigest:hash(event),
            source:'guest_migration', migrationId, acceptedAt:serverTimestamp() });
        }
        for (let i=0;i<dailyEntries.length;i++) {
          const group = dailyEntries[i], snap = dailySnaps[i], current = snap.exists ? snap.data() : {};
          const categoryCounts = {...(current.categoryCounts || {})};
          const gameCounts = {...(current.gameCounts || {})};
          let stars = 0, seconds = 0;
          for (const event of group.sessions) {
            categoryCounts[event.category_id] = (categoryCounts[event.category_id] || 0) + 1;
            gameCounts[String(event.game_id)] = (gameCounts[String(event.game_id)] || 0) + 1;
            stars += event.stars; seconds += event.duration_seconds;
          }
          const lastCompletedAt = group.sessions.reduce((latest,event) =>
            event.completed_at > latest ? event.completed_at : latest, current.lastCompletedAt || '');
          tx.set(dailyRefs[i], { sessionsCompleted:(current.sessionsCompleted || 0) + group.sessions.length,
            starsEarned:(current.starsEarned || 0) + stars,
            totalDurationSeconds:(current.totalDurationSeconds || 0) + seconds,
            categoryCounts, gameCounts, lastCompletedAt, updatedAt:serverTimestamp() }, {merge:true});
        }
      }
      if (type === 'game_progress') for (let i=0;i<normalized.length;i++) {
        const p = normalized[i], snap = recordSnaps[i], current = snap.exists ? snap.data() : {};
        const currentLast = current.lastPlayed?.toDate?.()?.getTime?.() || 0;
        const incomingLast = Date.parse(p.last_played);
        tx.set(recordRefs[i], { gameId:p.game_id, categoryId:p.category_id,
          progress:Math.max(current.progress || 0,p.progress), stars:Math.max(current.stars || 0,p.stars),
          completionStatus:(current.completionStatus === 'completed' || p.completion_status === 'completed') ? 'completed' : p.completion_status,
          playCount:Math.max(current.playCount || 0,p.play_count), totalSeconds:Math.max(current.totalSeconds || 0,p.total_seconds),
          sessionsCompleted:Math.max(current.sessionsCompleted || 0,p.play_count),
          starsEarned:Math.max(current.starsEarned || 0,p.stars),
          totalDurationSeconds:Math.max(current.totalDurationSeconds || 0,p.total_seconds),
          lastPlayed:new Date(Math.max(currentLast,incomingLast)),
          lastCompletedAt:new Date(Math.max(current.lastCompletedAt?.toDate?.()?.getTime?.() || Date.parse(current.lastCompletedAt || '') || 0,incomingLast)).toISOString(),
          updatedAt:serverTimestamp(), schemaVersion:1, importedFromGuestMigration:migrationId }, {merge:true});
      }
      if (type === 'beyond_screen') for (let i=0;i<normalized.length;i++) {
        const activity = normalized[i], snap = recordSnaps[i], incoming = new Date(activity.completed_at);
        if (!snap.exists) tx.create(recordRefs[i], { completedAt:incoming, schemaVersion:1, importedFromGuestMigration:migrationId });
        else {
          const existingAt = snap.data().completedAt?.toDate?.();
          if (existingAt && incoming < existingAt) tx.update(recordRefs[i], { completedAt:incoming, importedFromGuestMigration:migrationId });
        }
      }
      for (let i=0;i<migrationRecordRefs.length;i++) {
        tx.create(migrationRecordRefs[i], {
          recordType:type,
          recordKey:migrationRecordKeys[i],
          payloadDigest:type === 'sessions' ? hash(normalized[i]) : hash(normalized[i]),
          chunkIndex:input.chunkIndex,
          acceptedAt:serverTimestamp()
        });
      }
      tx.create(chunkRef, { chunkIndex:input.chunkIndex, recordType:type, records:normalized,
        digest, recordCount:normalized.length, acceptedAt:serverTimestamp() });
      const next = { ...accepted, [type]:currentTypeCount + normalized.length };
      tx.update(receipt, { acceptedCounts:next, updatedAt:serverTimestamp() });
      return { status:'accepted', chunkId, recordCount:normalized.length };
    });
  }
  async function finalize(uid, input) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid || '')) fail('unauthenticated','Parent authentication is required.');
    const migrationId = uuid(input?.migrationId);
    const { receipt, chunks } = refs(uid, migrationId);
    const parentRef = db.doc(`parents/${uid}`);
    const deletionRef = db.doc(`deletionRequests/${uid}`);
    return db.runTransaction(async tx => {
      const [parentSnap, deletionSnap, receiptSnap] = await Promise.all([tx.get(parentRef), tx.get(deletionRef), tx.get(receipt)]);
      if (deletionSnap.exists) fail('failed-precondition','This parent account has a deletion tombstone.');
      if (!parentSnap.exists) fail('failed-precondition','The parent profile was not found.');
      if (parentSnap.data().deletionStatus && parentSnap.data().deletionStatus !== 'ACTIVE') fail('failed-precondition','This parent account is locked for deletion.');
      if (!receiptSnap.exists) fail('not-found','Migration manifest was not found.');
      const manifest = receiptSnap.data();
      if (manifest.status === 'COMPLETED') return { status:'COMPLETED', migrationId, counts:manifest.counts };
      if (manifest.status !== 'IN_PROGRESS') fail('failed-precondition','Migration cannot be finalized.');
      const chunkSnap = await tx.get(chunks);
      if (chunkSnap.size !== manifest.expectedChunks) fail('failed-precondition','Not all migration chunks have been accepted.');
      const ordered = chunkSnap.docs.map(doc => doc.data()).sort((a,b) => a.chunkIndex-b.chunkIndex);
      if (ordered.some((chunk,index) => chunk.chunkIndex !== index)) fail('failed-precondition','Migration chunk indexes are incomplete.');
      const acceptedCounts = { children:0,sessions:0,game_progress:0,beyond_screen:0 };
      for (const chunk of ordered) {
        if (!TYPES.has(chunk.recordType) || hash({recordType:chunk.recordType,records:chunk.records}) !== chunk.digest) {
          fail('failed-precondition','A stored migration chunk failed its integrity check.');
        }
        acceptedCounts[chunk.recordType] += chunk.recordCount;
      }
      if (json(acceptedCounts) !== json(manifest.counts) || json(acceptedCounts) !== json(manifest.acceptedCounts)) {
        fail('failed-precondition','Migration record counts do not match the manifest.');
      }
      const payload = { schema_version:1, migration_id:migrationId, children:[], sessions:[], game_progress:[], beyond_screen:[] };
      for (const chunk of ordered) payload[chunk.recordType].push(...chunk.records);
      if (hash(payload) !== manifest.payloadDigest) fail('failed-precondition','Server-computed migration digest does not match the manifest.');
      tx.update(receipt,{status:'COMPLETED',completedAt:serverTimestamp(),serverVerifiedDigest:manifest.payloadDigest});
      return {status:'COMPLETED',migrationId,counts:manifest.counts};
    });
  }
  return { inspect, begin, submitChunk, finalize };
}

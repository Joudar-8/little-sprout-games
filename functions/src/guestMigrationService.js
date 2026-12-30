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
      || typeof raw.original_record_id !== 'string' || raw.original_record_id.length > 160
      || !Number.isInteger(game) || !CATEGORIES[game] || raw.category_id !== CATEGORIES[game]
      || !Number.isInteger(raw.level) || raw.level < 1 || raw.level > 3
      || !Number.isInteger(raw.stars) || raw.stars < 0 || raw.stars > 3
      || !Number.isInteger(raw.duration_seconds) || raw.duration_seconds < 1 || raw.duration_seconds > 3600
      || typeof raw.completed_at !== 'string' || !Number.isFinite(Date.parse(raw.completed_at))) fail('invalid-argument','Invalid learning session.');
    return { ...raw, completed_at: new Date(raw.completed_at).toISOString(), schema_version: 1 };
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

export function createGuestMigrationService({ db, serverTimestamp = () => new Date(), maxChunks = 1000 }) {
  if (!db?.doc || !db?.runTransaction) throw new TypeError('A Firestore-compatible database is required.');
  function refs(uid, migrationId) {
    const root = `parents/${uid}/migrationReceipts/${migrationId}`;
    return { receipt: db.doc(root), chunks: db.collection(`${root}/chunks`) };
  }
  async function begin(uid, input) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid || '')) fail('unauthenticated','Parent authentication is required.');
    const migrationId = uuid(input?.migrationId);
    const counts = countMap(input?.counts);
    if (!Number.isInteger(input?.expectedChunks) || input.expectedChunks < 0 || input.expectedChunks > maxChunks
      || typeof input?.payloadDigest !== 'string' || !/^[a-f0-9]{64}$/.test(input.payloadDigest)) fail('invalid-argument','Invalid migration manifest.');
    const { receipt } = refs(uid, migrationId);
    return db.runTransaction(async tx => {
      const snap = await tx.get(receipt);
      const manifest = { payloadDigest: input.payloadDigest, counts, expectedChunks: input.expectedChunks, schemaVersion: 1 };
      if (snap.exists) {
        const old = snap.data();
        if (old.payloadDigest !== manifest.payloadDigest || old.expectedChunks !== manifest.expectedChunks
          || json(old.counts) !== json(counts)) fail('already-exists','Migration ID was reused with a different manifest.');
        return { status: old.status, migrationId };
      }
      tx.create(receipt, { ...manifest, status: 'IN_PROGRESS', acceptedCounts: { children:0,sessions:0,game_progress:0,beyond_screen:0 },
        createdAt: serverTimestamp(), completedAt: null });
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
    return db.runTransaction(async tx => {
      const receiptSnap = await tx.get(receipt);
      if (!receiptSnap.exists || receiptSnap.data().status !== 'IN_PROGRESS') fail('failed-precondition','Migration is not accepting chunks.');
      const manifest = receiptSnap.data();
      if (input.chunkIndex >= manifest.expectedChunks) fail('invalid-argument','Chunk index exceeds the manifest.');
      const existing = await tx.get(chunkRef);
      if (existing.exists) {
        if (existing.data().digest !== digest) fail('already-exists','Chunk ID was reused with different content.');
        return { status:'already_accepted', chunkId };
      }
      const accepted = manifest.acceptedCounts || {};
      const currentTypeCount = accepted[type] || 0;
      if (currentTypeCount + input.records.length > manifest.counts[type]) fail('invalid-argument','Chunk exceeds the declared record count.');
      let normalized;
      if (type === 'children') normalized = input.records.map(record => normalizeRecord(type, record, new Set()));
      else {
        const childDocs = await tx.get(db.collection(`parents/${uid}/children`));
        const childIds = new Set(childDocs.docs.map(doc => doc.id));
        normalized = input.records.map(record => normalizeRecord(type, record, childIds));
      }
      const bytes = Buffer.byteLength(json(normalized), 'utf8');
      if (bytes > MAX_CHUNK_BYTES) fail('invalid-argument','Normalized migration chunk exceeds the size limit.');
      // The immutable chunk ledger is the source of truth for retries and finalization.
      tx.create(chunkRef, { chunkIndex: input.chunkIndex, recordType: type, records: normalized, digest, recordCount: normalized.length, acceptedAt: serverTimestamp() });
      const next = { ...accepted, [type]: currentTypeCount + normalized.length };
      tx.update(receipt, { acceptedCounts: next, updatedAt: serverTimestamp() });
      return { status:'accepted', chunkId, recordCount: normalized.length };
    });
  }
  async function finalize(uid, input) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid || '')) fail('unauthenticated','Parent authentication is required.');
    const migrationId = uuid(input?.migrationId);
    const { receipt, chunks } = refs(uid, migrationId);
    return db.runTransaction(async tx => {
      const receiptSnap = await tx.get(receipt);
      if (!receiptSnap.exists) fail('not-found','Migration manifest was not found.');
      const manifest = receiptSnap.data();
      if (manifest.status === 'COMPLETED') return { status:'COMPLETED', migrationId, counts: manifest.counts };
      if (manifest.status !== 'IN_PROGRESS') fail('failed-precondition','Migration cannot be finalized.');
      const chunkSnap = await tx.get(chunks);
      if (chunkSnap.size !== manifest.expectedChunks) fail('failed-precondition','Not all migration chunks have been accepted.');
      const ordered = chunkSnap.docs.map(d => d.data()).sort((a,b) => a.chunkIndex-b.chunkIndex);
      if (new Set(ordered.map(c => c.chunkIndex)).size !== manifest.expectedChunks) fail('failed-precondition','Migration chunk indexes are incomplete.');
      const acceptedCounts = { children:0,sessions:0,game_progress:0,beyond_screen:0 };
      for (const chunk of ordered) acceptedCounts[chunk.recordType] += chunk.recordCount;
      if (json(acceptedCounts) !== json(manifest.counts) || json(acceptedCounts) !== json(manifest.acceptedCounts)) fail('failed-precondition','Migration record counts do not match the manifest.');
      const payload = { schema_version:1, migration_id:migrationId, children:[], sessions:[], game_progress:[], beyond_screen:[] };
      for (const chunk of ordered) payload[chunk.recordType].push(...chunk.records);
      if (hash(payload) !== manifest.payloadDigest) fail('failed-precondition','Server-computed migration digest does not match the manifest.');
      // Child IDs are never overwritten: an existing identical child is accepted; a differing child is a hard conflict.
      const childRefs = payload.children.map(c => db.doc(`parents/${uid}/children/${c.child_id}`));
      const childSnaps = await Promise.all(childRefs.map(ref => tx.get(ref)));
      for (let i=0;i<childSnaps.length;i++) {
        const child = payload.children[i], snap = childSnaps[i];
        const expected = { nickname:child.nickname, ageLevel:child.age_level, interfaceLanguage:child.interface_language,
          learningLanguage:child.learning_language, audioLanguage:child.audio_language, createdAt:new Date(child.created_at), schemaVersion:1 };
        if (snap.exists) {
          const actual = snap.data();
          for (const [key,value] of Object.entries(expected)) {
            const found = actual[key];
            const equal = value instanceof Date ? found?.toDate?.().getTime() === value.getTime() : found === value;
            if (!equal) fail('already-exists','A child profile ID conflicts with an existing cloud profile.');
          }
        } else tx.create(childRefs[i], { ...expected, updatedAt:serverTimestamp() });
      }
      // Sessions are immutable and deduplicated by their deterministic SHA-256 event IDs.
      for (const event of payload.sessions) {
        const ref = db.doc(`parents/${uid}/children/${event.child_id}/sessions/${event.event_id}`);
        const snap = await tx.get(ref);
        const eventDigest = hash(event);
        if (snap.exists && snap.data().payloadDigest !== eventDigest) fail('already-exists','A migrated session ID conflicts with existing cloud data.');
        if (!snap.exists) tx.create(ref, { gameId:event.game_id, categoryId:event.category_id, learningLevel:event.level,
          starsEarned:event.stars, durationSeconds:event.duration_seconds, completedAt:new Date(event.completed_at),
          payloadDigest:eventDigest, source:'guest_migration', migrationId, acceptedAt:serverTimestamp() });
      }
      for (const progress of payload.game_progress) {
        const ref = db.doc(`parents/${uid}/children/${progress.child_id}/gameProgress/${progress.game_id}`);
        const snap = await tx.get(ref);
        const current = snap.exists ? snap.data() : {};
        tx.set(ref, { gameId:progress.game_id, categoryId:progress.category_id,
          progress:Math.max(current.progress || 0, progress.progress), stars:Math.max(current.stars || 0, progress.stars),
          completionStatus:(current.completionStatus === 'completed' || progress.completion_status === 'completed') ? 'completed' : progress.completion_status,
          playCount:Math.max(current.playCount || 0, progress.play_count), totalSeconds:Math.max(current.totalSeconds || 0, progress.total_seconds),
          lastPlayed: new Date(Math.max(Date.parse(current.lastPlayed?.toDate?.()?.toISOString?.() || 0) || 0, Date.parse(progress.last_played))),
          updatedAt:serverTimestamp(), schemaVersion:1, importedFromGuestMigration:migrationId }, { merge:true });
      }
      for (const activity of payload.beyond_screen) {
        const ref = db.doc(`parents/${uid}/children/${activity.child_id}/beyondScreen/${activity.activity_id}`);
        const snap = await tx.get(ref);
        const incoming = new Date(activity.completed_at);
        if (!snap.exists) tx.create(ref, { completedAt:incoming, schemaVersion:1, importedFromGuestMigration:migrationId });
        else {
          const existing = snap.data().completedAt?.toDate?.();
          if (existing && incoming < existing) tx.update(ref, { completedAt:incoming, importedFromGuestMigration:migrationId });
        }
      }
      tx.update(receipt, { status:'COMPLETED', completedAt:serverTimestamp(), serverVerifiedDigest:manifest.payloadDigest });
      return { status:'COMPLETED', migrationId, counts:manifest.counts };
    });
  }
  return { begin, submitChunk, finalize };
}

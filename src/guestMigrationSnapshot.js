const SUPPORTED_LANGUAGES = new Set(['en-US','en-GB','ar','de-DE','fr-FR','sk-SK','cs-CZ','hu-HU']);
const GAME_CATEGORIES = Object.freeze({
  1:'language',2:'sensorial',3:'practical',4:'sensorial',5:'math',6:'science',7:'logic',8:'logic',9:'sensorial',10:'logic',
  11:'language',12:'math',13:'sensorial',14:'math',15:'practical',16:'sensorial',17:'science',18:'logic',19:'practical',20:'math',
  21:'practical',22:'sel',23:'math',24:'science',25:'sensorial',26:'logic',27:'language',28:'practical',29:'logic',30:'practical',
  31:'sensorial',32:'math',33:'language',34:'practical',35:'sel',36:'science'
});
const MAX_CHUNK_BYTES = 180 * 1024;
const MAX_CHUNK_RECORDS = 100;
const MAX_MIGRATION_CHUNKS = 40;

function deepFreeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}
function text(value, field, max = 128) {
  if (typeof value !== 'string' || !value.trim() || value.length > max) throw new TypeError(`Invalid migration field: ${field}`);
  return value.trim();
}
function integer(value, field, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) throw new TypeError(`Invalid migration field: ${field}`);
  return value;
}
function iso(value, field) {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) throw new TypeError(`Invalid migration field: ${field}`);
  return new Date(value).toISOString();
}
function locale(value, field) {
  if (!SUPPORTED_LANGUAGES.has(value)) throw new TypeError(`Unsupported migration locale: ${field}`);
  return value;
}
function cleanChild(source, guestParentId) {
  if (!source || source.parent_id !== guestParentId) throw new TypeError('Guest child ownership mismatch.');
  const id = text(source.child_id, 'child_id', 128);
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new TypeError('Invalid migration child ID.');
  const age = integer(source.age_level, 'age_level', 1, 3);
  const child = {
    child_id: id,
    nickname: text(source.nickname || 'Sprout', 'nickname', 24),
    age_level: age,
    interface_language: locale(source.interface_language, 'interface_language'),
    learning_language: locale(source.learning_language, 'learning_language'),
    audio_language: locale(source.audio_language, 'audio_language'),
    created_at: iso(source.created_at, 'child.created_at'),
    schema_version: 1
  };
  return child;
}
function cleanHistory(source, childIds, migrationId) {
  if (!source || !childIds.has(source.child_id)) throw new TypeError('Learning history references a non-guest child.');
  const originalId = text(source.id, 'history.id', 160);
  const gameId = integer(source.game_id, 'history.game_id', 1, 1000);
  const categoryId = GAME_CATEGORIES[integer(source.game_id, 'history.game_id', 1, 36)];
  if (!categoryId) throw new TypeError('Unsupported learning history game ID.');
  const level = integer(source.level, 'history.level', 1, 3);
  const stars = integer(source.stars, 'history.stars', 0, 3);
  const duration = integer(source.duration_seconds, 'history.duration_seconds', 1, 3600);
  return {
    event_id: null,
    original_record_id: originalId,
    child_id: source.child_id,
    game_id: gameId,
    category_id: categoryId,
    level,
    stars,
    duration_seconds: duration,
    completed_at: iso(source.timestamp, 'history.timestamp')
  };
}
function cleanGameProgress(source, childIds) {
  if (!source || !childIds.has(source.child_id)) throw new TypeError('Game progress references a non-guest child.');
  const gameId = integer(source.game_id, 'gameProgress.game_id', 1, 36);
  const categoryId = GAME_CATEGORIES[gameId];
  if (!categoryId) throw new TypeError('Unsupported game progress game ID.');
  return {
    child_id: source.child_id,
    game_id: gameId,
    category_id: categoryId,
    progress: integer(source.progress, 'gameProgress.progress', 0, 100),
    stars: integer(source.stars, 'gameProgress.stars', 0, 1000000),
    completion_status: text(source.completion_status, 'gameProgress.completion_status', 32),
    play_count: integer(source.play_count, 'gameProgress.play_count', 0, 10000000),
    total_seconds: integer(source.total_seconds, 'gameProgress.total_seconds', 0, 315360000),
    last_played: iso(source.last_played, 'gameProgress.last_played'),
    updated_at: iso(source.updated_at, 'gameProgress.updated_at'),
    schema_version: 1
  };
}
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, stable(value[key])]));
  return value;
}
export function canonicalJson(value) { return JSON.stringify(stable(value)); }
export async function sha256Hex(value, cryptoImpl = globalThis.crypto) {
  if (!cryptoImpl?.subtle || typeof TextEncoder === 'undefined') throw new Error('Web Crypto SHA-256 is unavailable.');
  const bytes = new TextEncoder().encode(typeof value === 'string' ? value : canonicalJson(value));
  const digest = await cryptoImpl.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}
export async function buildGuestMigrationSnapshot(db, { migrationId, cryptoImpl = globalThis.crypto } = {}) {
  const guest = db?.guestParentAccount;
  if (!guest || guest.account_status !== 'guest') throw new Error('NO_GUEST_SNAPSHOT');
  const guestParentId = text(guest.parent_id, 'guest.parent_id', 128);
  if (!/^[A-Za-z0-9_-]+$/.test(guestParentId)) throw new TypeError('Invalid guest parent ID.');
  if (typeof migrationId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(migrationId)) {
    throw new TypeError('A stable UUID v4 migration ID is required.');
  }
  const rawChildren = (db.childProfiles || []).filter((child) => child?.parent_id === guestParentId);
  const children = rawChildren.map((child) => cleanChild(child, guestParentId));
  const childIds = new Set(children.map((child) => child.child_id));
  if (childIds.size !== children.length) throw new Error('DUPLICATE_GUEST_CHILD_ID');
  const sessions = (db.learningHistory || []).filter((item) => childIds.has(item?.child_id))
    .map((item) => cleanHistory(item, childIds, migrationId));
  for (const event of sessions) {
    event.event_id = await sha256Hex(`${migrationId}:${event.child_id}:${event.original_record_id}`, cryptoImpl);
  }
  const gameProgress = (db.gameProgress || []).filter((item) => childIds.has(item?.child_id)).map((item) => cleanGameProgress(item, childIds));
  const beyondScreen = [];
  const activityRoot = db.beyondScreenCompleted || {};
  for (const childId of childIds) {
    const activities = activityRoot[childId] || {};
    if (!activities || typeof activities !== 'object' || Array.isArray(activities)) throw new TypeError('Invalid beyond-screen activity map.');
    for (const [activityId, completedAt] of Object.entries(activities)) {
      beyondScreen.push({ child_id: childId, activity_id: (() => { const id = text(activityId, 'activity_id', 128); if (!/^[A-Za-z0-9_-]{1,128}$/.test(id)) throw new TypeError('Invalid beyond-screen activity ID.'); return id; })(), completed_at: iso(completedAt, 'beyondScreen.completed_at'), schema_version: 1 });
    }
  }
  const payload = { schema_version: 1, migration_id: migrationId, children, sessions, game_progress: gameProgress, beyond_screen: beyondScreen };
  const digest = await sha256Hex(payload, cryptoImpl);
  return deepFreeze({ ...payload, manifest: { digest, counts: { children: children.length, sessions: sessions.length, game_progress: gameProgress.length, beyond_screen: beyondScreen.length } } });
}
export function chunkMigrationRecords(snapshot, { maxBytes = MAX_CHUNK_BYTES, maxRecords = MAX_CHUNK_RECORDS } = {}) {
  if (!snapshot?.migration_id || !snapshot?.manifest?.digest) throw new TypeError('A validated migration snapshot is required.');
  if (!Number.isInteger(maxBytes) || maxBytes < 1024 || maxBytes > MAX_CHUNK_BYTES) throw new TypeError('Invalid migration chunk byte limit.');
  if (!Number.isInteger(maxRecords) || maxRecords < 1 || maxRecords > MAX_CHUNK_RECORDS) throw new TypeError('Invalid migration chunk record limit.');
  const groups = [
    ['children', snapshot.children],
    ['sessions', snapshot.sessions],
    ['game_progress', snapshot.game_progress],
    ['beyond_screen', snapshot.beyond_screen]
  ];
  const chunks = [];
  for (const [recordType, records] of groups) {
    let current = [];
    for (const record of records) {
      const candidate = [...current, record];
      const bytes = new TextEncoder().encode(canonicalJson(candidate)).length;
      if (bytes > maxBytes || candidate.length > maxRecords) {
        if (!current.length) throw new RangeError('A single migration record exceeds the chunk limit.');
        chunks.push({ record_type: recordType, records: current });
        current = [record];
        if (new TextEncoder().encode(canonicalJson(current)).length > maxBytes) throw new RangeError('A single migration record exceeds the chunk limit.');
      } else current = candidate;
    }
    if (current.length) chunks.push({ record_type: recordType, records: current });
  }
  if (chunks.length > MAX_MIGRATION_CHUNKS) throw new RangeError('Guest migration exceeds the safe 40-chunk limit; retain the local guest data and request assisted migration.');
  return chunks.map((chunk, index) => ({
    ...chunk,
    chunk_index: index,
    chunk_id: `${snapshot.migration_id}-${String(index).padStart(4, '0')}`
  }));
}

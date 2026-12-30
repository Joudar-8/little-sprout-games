import test from 'node:test';
import assert from 'node:assert/strict';
import { createAccountDeletionRuntime } from '../src/accountDeletionRuntime.js';

function fakeBucket(name) {
  const objects = new Map();
  let generation = 1;
  return {
    name,
    objects,
    async getFiles({ prefix, pageToken, maxResults = 100 }) {
      const names = [...objects.keys()].filter(key => key.startsWith(prefix)).sort();
      const offset = Number(pageToken || 0);
      const page = names.slice(offset, offset + maxResults).map(key => ({ ...this.file(key), name: key }));
      const next = offset + page.length < names.length
        ? { prefix, autoPaginate: false, pageToken: String(offset + page.length) }
        : null;
      return [page, next];
    },
    file(path) {
      return {
        async exists() { return [objects.has(path)]; },
        async download() { return [Buffer.from(objects.get(path).body)]; },
        async getMetadata() { return [{ generation: String(objects.get(path).generation) }]; },
        async save(body, options = {}) {
          const old = objects.get(path);
          const expected = options.preconditionOpts?.ifGenerationMatch;
          if (expected === 0 && old) throw Object.assign(new Error('precondition'), { code: 412 });
          if (expected !== undefined && expected !== 0
            && (!old || String(old.generation) !== String(expected))) {
            throw Object.assign(new Error('precondition'), { code: 412 });
          }
          objects.set(path, { body: String(body), generation: generation++ });
        }
      };
    }
  };
}

function fakeFirestore() {
  const documents = new Map();
  function ref(path) {
    return {
      path,
      async get() {
        const value = documents.get(path);
        return { exists: Boolean(value), data: () => value };
      },
      async listCollections() {
        const prefix = `${path}/`;
        const names = new Set();
        for (const key of documents.keys()) {
          if (!key.startsWith(prefix)) continue;
          const remainder = key.slice(prefix.length);
          const name = remainder.split('/')[0];
          if (name) names.add(name);
        }
        return [...names].map(name => ({
          limit() {
            return {
              async get() {
                const collectionPrefix = `${path}/${name}/`;
                const exists = [...documents.keys()].some(key => key.startsWith(collectionPrefix));
                return { empty: !exists };
              }
            };
          }
        }));
      }
    };
  }
  return {
    documents,
    doc(path) { return ref(path); },
    async runTransaction(callback) {
      const writes = [];
      const tx = {
        async get(documentRef) {
          const value = documents.get(documentRef.path);
          return { exists: value !== undefined, data: () => value };
        },
        update(documentRef, patch) { writes.push({ type: 'update', path: documentRef.path, value: patch }); },
        create(documentRef, value) { writes.push({ type: 'create', path: documentRef.path, value }); }
      };
      const result = await callback(tx);
      for (const write of writes) {
        if (write.type === 'create' && documents.has(write.path)) throw Object.assign(new Error('already exists'), { code: 'already-exists' });
        documents.set(write.path, write.type === 'update'
          ? { ...documents.get(write.path), ...write.value }
          : write.value);
      }
      return result;
    },
    async recursiveDelete(documentRef) {
      for (const key of [...documents.keys()]) {
        if (key === documentRef.path || key.startsWith(`${documentRef.path}/`)) documents.delete(key);
      }
    }
  };
}

test('composed runtime retries after Auth failure and completes deletion in correct order', async () => {
  const ledgerBucket = fakeBucket('workflow-ledger');
  const tombstoneBucket = fakeBucket('immutable-tombstones');
  const db = fakeFirestore();
  db.documents.set('parents/parent-1', { uid: 'parent-1', email: 'parent@example.invalid' });
  db.documents.set('parents/parent-1/children/child-1', { nickname: 'Sprout' });
  db.documents.set('parents/parent-1/children/child-1/sessions/session-1', { stars: 2 });
  db.documents.set('parents/parent-1/migrationReceipts/migration-1/chunks/0', { payload: 'test' });

  let authCalls = 0;
  const authAdmin = {
    async deleteUser(uid) {
      assert.equal(uid, 'parent-1');
      authCalls++;
      if (authCalls === 1) throw Object.assign(new Error('temporary Auth outage'), { code: 'auth/internal-error' });
    }
  };

  const runtime = createAccountDeletionRuntime({
    ledgerBucket,
    tombstoneBucket,
    db,
    authAdmin,
    now: () => 1_800_000_000_000,
    logger: { info() {}, warn() {} }
  });

  const requested = await runtime.requestService.request({
    uid: 'parent-1',
    emailVerified: true,
    authTime: 1_800_000_000
  });
  assert.equal(requested.status, 'REQUESTED');
  assert.equal(db.documents.get('parents/parent-1').deletionStatus, 'REQUESTED');
  assert.equal(db.documents.get('parents/parent-1').deletionRequestId, requested.requestId);
  assert.equal(db.documents.get('deletionRequests/parent-1').requestId, requested.requestId);

  const first = await runtime.retryPending({ limit: 10 });
  assert.equal(first.retryPending, 1);
  assert.equal(first.completed, 0);
  assert.equal((await runtime.ledger.get('parent-1')).status, 'FIRESTORE_PURGED');
  assert.equal(db.documents.has('parents/parent-1'), false);
  assert.equal(db.documents.has('deletionRequests/parent-1'), true);
  assert.equal(tombstoneBucket.objects.has('deletion-tombstones/v1/parent-1.json'), true);
  assert.equal(authCalls, 1);

  const second = await runtime.retryPending({ limit: 10 });
  assert.equal(second.completed, 1);
  assert.equal(second.retryPending, 0);
  assert.equal((await runtime.ledger.get('parent-1')).status, 'COMPLETED');
  assert.equal(authCalls, 2);

  const third = await runtime.retryPending({ limit: 10 });
  assert.equal(third.scanned, 0);
});

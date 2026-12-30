import test from 'node:test';
import assert from 'node:assert/strict';
import { createCloudStorageDeletionLedger } from '../src/cloudStorageDeletionLedger.js';

function fakeBucket() {
  const objects = new Map();
  let generation = 1;
  return {
    objects,
    async getFiles({ prefix }) { return [[...objects.keys()].filter(name => name.startsWith(prefix)).map(name => ({ ...this.file(name), name }))]; },
    file(path) {
      return {
        async exists() { return [objects.has(path)]; },
        async download() {
          const value = objects.get(path);
          if (!value) throw Object.assign(new Error('not found'), { code: 404 });
          return [Buffer.from(value.body)];
        },
        async getMetadata() {
          const value = objects.get(path);
          if (!value) throw Object.assign(new Error('not found'), { code: 404 });
          return [{ generation: String(value.generation) }];
        },
        async save(body, options = {}) {
          const current = objects.get(path);
          const expected = options.preconditionOpts?.ifGenerationMatch;
          if (expected === 0 && current) throw Object.assign(new Error('precondition'), { code: 412 });
          if (expected !== undefined && expected !== 0
            && (!current || String(current.generation) !== String(expected))) {
            throw Object.assign(new Error('precondition'), { code: 412 });
          }
          objects.set(path, { body: String(body), generation: generation++ });
        }
      };
    }
  };
}

test('creates a request and writes a separately immutable verified tombstone', async () => {
  const bucket = fakeBucket();
  const ledger = createCloudStorageDeletionLedger(bucket);
  const created = await ledger.createRequest({
    uid: 'parent-1', requestId: 'request_12345678', createdAt: '2026-12-30T00:00:00.000Z'
  });
  assert.equal(created.status, 'REQUESTED');
  const tombstone = await ledger.writeTombstone({
    uid: 'parent-1', requestId: 'request_12345678', createdAt: created.createdAt
  });
  assert.equal(tombstone.verified, true);
  assert.equal(bucket.objects.has('deletion-tombstones/v1/parent-1.json'), true);
  assert.equal(bucket.objects.has('deletion-requests/v1/parent-1.json'), true);
});

test('retries are idempotent and conflicting request identities are rejected', async () => {
  const ledger = createCloudStorageDeletionLedger(fakeBucket());
  const input = { uid: 'parent-2', requestId: 'request_abcdefgh', createdAt: '2026-12-30T00:00:00.000Z' };
  await ledger.createRequest(input);
  await ledger.createRequest(input);
  await ledger.writeTombstone(input);
  assert.equal((await ledger.writeTombstone(input)).verified, true);
  await assert.rejects(
    ledger.createRequest({ ...input, requestId: 'request_different' }),
    error => error.code === 'already-exists'
  );
});

test('state transitions use generation preconditions and reject stale writers', async () => {
  const ledger = createCloudStorageDeletionLedger(fakeBucket());
  await ledger.createRequest({
    uid: 'parent-3', requestId: 'request_abcdefgh', createdAt: '2026-12-30T00:00:00.000Z'
  });
  const first = await ledger.transition('parent-3', 'REQUESTED', 'TOMBSTONED', { tombstonedAt: 'now' });
  assert.equal(first.status, 'TOMBSTONED');
  await assert.rejects(
    ledger.transition('parent-3', 'REQUESTED', 'TOMBSTONED', {}),
    error => error.code === 'aborted'
  );
});

test('rejects malformed UIDs and request IDs', async () => {
  const ledger = createCloudStorageDeletionLedger(fakeBucket());
  await assert.rejects(
    ledger.createRequest({ uid: '../other', requestId: 'request_abcdefgh', createdAt: '2026-12-30' }),
    error => error.code === 'invalid-argument'
  );
  await assert.rejects(
    ledger.createRequest({ uid: 'parent-4', requestId: 'x', createdAt: '2026-12-30' }),
    error => error.code === 'invalid-argument'
  );
});

test('lists only nonterminal deletion requests in creation order', async () => {
  const ledger = createCloudStorageDeletionLedger(fakeBucket());
  await ledger.createRequest({ uid: 'parent-z', requestId: 'request_zzzzzzzz', createdAt: '2026-12-30T02:00:00.000Z' });
  await ledger.createRequest({ uid: 'parent-a', requestId: 'request_aaaaaaaa', createdAt: '2026-12-30T01:00:00.000Z' });
  await ledger.transition('parent-a', 'REQUESTED', 'TOMBSTONED', {});
  await ledger.transition('parent-a', 'TOMBSTONED', 'FIRESTORE_PURGED', {});
  await ledger.transition('parent-a', 'FIRESTORE_PURGED', 'AUTH_PURGED', {});
  await ledger.transition('parent-a', 'AUTH_PURGED', 'COMPLETED', {});
  const pending = await ledger.listPending({ limit: 10 });
  assert.deepEqual(pending.map(item => item.uid), ['parent-z']);
  await assert.rejects(ledger.listPending({ limit: 101 }), error => error.code === 'invalid-argument');
});

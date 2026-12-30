import test from 'node:test';
import assert from 'node:assert/strict';
import { createCloudStorageDeletionLedger } from '../src/cloudStorageDeletionLedger.js';

function fakeBucket() {
  const objects = new Map();
  let generation = 1;
  return {
    objects,
    async getFiles({ prefix, pageToken, maxResults = 100 }) {
      const names = [...objects.keys()].filter(name => name.startsWith(prefix)).sort();
      const offset = Number(pageToken || 0);
      const page = names.slice(offset, offset + maxResults).map(name => ({ ...this.file(name), name }));
      const next = offset + page.length < names.length
        ? { prefix, autoPaginate: false, pageToken: String(offset + page.length) }
        : null;
      return [page, next];
    },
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

function makeLedger() {
  const ledgerBucket = fakeBucket();
  const tombstoneBucket = fakeBucket();
  return {
    ledger: createCloudStorageDeletionLedger({ ledgerBucket, tombstoneBucket }),
    ledgerBucket,
    tombstoneBucket
  };
}

test('creates a request and writes a separately immutable verified tombstone', async () => {
  const { ledger, ledgerBucket, tombstoneBucket } = makeLedger();
  const created = await ledger.createRequest({
    uid: 'parent-1', requestId: 'request_12345678', createdAt: '2026-12-30T00:00:00.000Z'
  });
  assert.equal(created.status, 'REQUESTED');
  const tombstone = await ledger.writeTombstone({
    uid: 'parent-1', requestId: 'request_12345678', createdAt: created.createdAt
  });
  assert.equal(tombstone.verified, true);
  assert.equal(tombstoneBucket.objects.has('deletion-tombstones/v1/parent-1.json'), true);
  assert.equal(ledgerBucket.objects.has('deletion-requests/v1/parent-1.json'), true);
});

test('retries are idempotent and conflicting request identities are rejected', async () => {
  const ledger = makeLedger().ledger;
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
  const ledger = makeLedger().ledger;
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
  const ledger = makeLedger().ledger;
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
  const ledger = makeLedger().ledger;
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

test('bounds object scans and continues pagination until it finds pending requests', async () => {
  const { ledger } = makeLedger();
  for (let i = 0; i < 8; i++) {
    const uid = `done-${i}`;
    await ledger.createRequest({ uid, requestId: `request_done_${i}`, createdAt: `2026-12-30T00:0${i}:00.000Z` });
    await ledger.transition(uid, 'REQUESTED', 'TOMBSTONED', {});
    await ledger.transition(uid, 'TOMBSTONED', 'FIRESTORE_PURGED', {});
    await ledger.transition(uid, 'FIRESTORE_PURGED', 'AUTH_PURGED', {});
    await ledger.transition(uid, 'AUTH_PURGED', 'COMPLETED', {});
  }
  await ledger.createRequest({ uid: 'pending-a', requestId: 'request_pending_a', createdAt: '2026-12-30T01:00:00.000Z' });
  await ledger.createRequest({ uid: 'pending-b', requestId: 'request_pending_b', createdAt: '2026-12-30T02:00:00.000Z' });

  const pending = await ledger.listPending({ limit: 1, maxScanned: 20 });
  assert.equal(pending.length, 1);
  assert.equal(pending[0].uid, 'pending-a');
  await assert.rejects(ledger.listPending({ limit: 10, maxScanned: 9 }), error => error.code === 'invalid-argument');
});

test('rejects using one bucket for mutable workflow state and retained tombstones', () => {
  const bucket = fakeBucket();
  assert.throws(
    () => createCloudStorageDeletionLedger({ ledgerBucket: bucket, tombstoneBucket: bucket }),
    /different buckets/i
  );
});

test('returns oldest pending requests rather than the first lexicographic UIDs', async () => {
  const { ledger } = makeLedger();
  await ledger.createRequest({
    uid: 'z-parent', requestId: 'request_zzzzzzzz',
    createdAt: '2026-12-30T01:00:00.000Z'
  });
  await ledger.createRequest({
    uid: 'a-parent', requestId: 'request_aaaaaaaa',
    createdAt: '2026-12-30T02:00:00.000Z'
  });
  const pending = await ledger.listPending({ limit: 1, maxScanned: 10 });
  assert.equal(pending.length, 1);
  assert.equal(pending[0].uid, 'z-parent');
});

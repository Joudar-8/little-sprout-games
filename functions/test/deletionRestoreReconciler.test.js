import test from 'node:test';
import assert from 'node:assert/strict';
import { createDeletionRestoreReconciler } from '../src/deletionRestoreReconciler.js';

function setup(objects = []) {
  const files = new Map(objects.map(({ name, value }) => [name, JSON.stringify(value)]));
  const calls = [];
  const bucket = {
    async getFiles({ prefix, pageToken, maxResults = 100 }) {
      const names = [...files.keys()].filter(name => name.startsWith(prefix)).sort();
      const offset = Number(pageToken || 0);
      const page = names.slice(offset, offset + maxResults).map(name => ({
        name,
        async exists() { return [files.has(name)]; },
        async download() { return [Buffer.from(files.get(name))]; }
      }));
      const next = offset + page.length < names.length
        ? { prefix, autoPaginate: false, pageToken: String(offset + page.length) }
        : null;
      return [page, next];
    },
    file(name) { return { name }; }
  };
  const existing = new Map();
  const ledger = {
    async get(uid) { return existing.get(uid) || null; },
    async createRequest(record) {
      calls.push(['ledger.create', record.uid, record.requestId]);
      const value = { ...record, status: 'REQUESTED' };
      existing.set(record.uid, value);
      return value;
    }
  };
  const deletionGate = {
    async lock(input) {
      calls.push(['gate.lock', input.uid, input.requestId]);
      return { requestId: input.requestId };
    }
  };
  const firestorePurger = {
    async purgeParentTree(uid) { calls.push(['purge', uid]); },
    async verifyParentTreeAbsent(uid) { calls.push(['verify', uid]); return true; }
  };
  return {
    calls, existing,
    service: createDeletionRestoreReconciler({
      tombstoneBucket: bucket, deletionGate, firestorePurger, ledger
    })
  };
}

const tombstone = (uid, requestId = 'restore_request_123') => ({
  schemaVersion: 1, uid, requestId,
  createdAt: '2026-12-30T09:00:00.000Z',
  tombstonedAt: '2026-12-30T09:01:00.000Z',
  reason: 'parent_account_deletion'
});

test('replays a valid tombstone: barrier, recursive purge, verification, ledger recovery', async () => {
  const { service, calls, existing } = setup([{
    name: 'deletion-tombstones/v1/parent-a.json',
    value: tombstone('parent-a')
  }]);
  const result = await service.reconcile();
  assert.equal(result.enumerated, 1);
  assert.equal(result.reconciled, 1);
  assert.equal(result.results[0].parentTreeAbsent, true);
  assert.deepEqual(calls.map(x => x[0]), ['gate.lock', 'purge', 'verify', 'ledger.create']);
  assert.equal(existing.get('parent-a').requestId, 'restore_request_123');
});

test('validates every tombstone before making any destructive change', async () => {
  const { service, calls } = setup([
    { name: 'deletion-tombstones/v1/parent-a.json', value: tombstone('parent-a') },
    { name: 'deletion-tombstones/v1/parent-b.json', value: { ...tombstone('parent-b'), requestId: 'bad' } }
  ]);
  await assert.rejects(service.reconcile(), error => error.code === 'failed-precondition');
  assert.deepEqual(calls, []);
});

test('rejects object-key and payload UID mismatch', async () => {
  const { service, calls } = setup([{
    name: 'deletion-tombstones/v1/parent-a.json',
    value: tombstone('parent-b')
  }]);
  await assert.rejects(service.reconcile(), error => error.code === 'failed-precondition');
  assert.deepEqual(calls, []);
});

test('does not overwrite a conflicting existing workflow request ID', async () => {
  const { service, existing, calls } = setup([{
    name: 'deletion-tombstones/v1/parent-a.json',
    value: tombstone('parent-a')
  }]);
  existing.set('parent-a', { requestId: 'different_request_123', status: 'COMPLETED' });
  await assert.rejects(service.reconcile(), error => error.code === 'failed-precondition');
  assert.deepEqual(calls.map(x => x[0]), ['gate.lock', 'purge', 'verify']);
});

test('fails closed when the Firestore purge cannot be verified', async () => {
  const { service } = setup([{
    name: 'deletion-tombstones/v1/parent-a.json',
    value: tombstone('parent-a')
  }]);
  // The fake verifier is replaced by a failing verifier through an equivalent
  // service instance to ensure no ledger recovery occurs after failed purge.
  const calls = [];
  const bucket = {
    async getFiles() {
      return [[{
        name: 'deletion-tombstones/v1/parent-a.json',
        async exists() { return [true]; },
        async download() { return [Buffer.from(JSON.stringify(tombstone('parent-a')))]; }
      }], null];
    },
    file(name) { return { name }; }
  };
  const serviceFail = createDeletionRestoreReconciler({
    tombstoneBucket: bucket,
    deletionGate: { async lock(input) { return { requestId: input.requestId }; } },
    firestorePurger: {
      async purgeParentTree(uid) { calls.push(['purge', uid]); },
      async verifyParentTreeAbsent() { return false; }
    },
    ledger: {
      async get() { return null; },
      async createRequest() { calls.push(['ledger']); }
    }
  });
  await assert.rejects(serviceFail.reconcile(), error => error.code === 'failed-precondition');
  assert.deepEqual(calls.map(x => x[0]), ['purge']);
});

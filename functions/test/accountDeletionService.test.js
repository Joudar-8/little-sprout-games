import test from 'node:test';
import assert from 'node:assert/strict';
import { createAccountDeletionService, accountDeletionStates as S, AccountDeletionError } from '../src/accountDeletionService.js';

function harness(overrides = {}) {
  const calls = [];
  let transitionFailures = overrides.transitionFailures || 0;
  let transitionCalls = 0;
  const records = new Map([['parent-1', {
    uid: 'parent-1', requestId: 'req-1', status: S.REQUESTED, createdAt: '2026-12-30T00:00:00.000Z'
  }]]);
  const ledger = {
    async get(uid) { return records.get(uid) || null; },
    async writeTombstone(input) {
      calls.push(['tombstone', input.uid]);
      return overrides.tombstone ? overrides.tombstone(input) : { verified: true };
    },
    async transition(uid, expected, next, metadata) {
      calls.push(['transition', expected, next]);
      transitionCalls++;
      if (overrides.transitionFailureAt?.includes(transitionCalls)) throw new Error('temporary ledger write failure');
      if (transitionFailures > 0) { transitionFailures--; throw new Error('temporary ledger write failure'); }
      const current = records.get(uid);
      if (!current || current.status !== expected) {
        const error = new Error('Concurrent or invalid state transition.');
        error.code = 'aborted';
        throw error;
      }
      const updated = { ...current, ...metadata, status: next };
      records.set(uid, updated);
      return updated;
    }
  };
  const firestorePurger = {
    async purgeParentTree(uid) {
      calls.push(['purge', uid]);
      if (overrides.purge) return overrides.purge(uid);
    },
    async verifyParentTreeAbsent(uid) {
      calls.push(['verify', uid]);
      return overrides.verify ? overrides.verify(uid) : true;
    }
  };
  const authAdmin = {
    async deleteUser(uid) {
      calls.push(['auth-delete', uid]);
      if (overrides.deleteUser) return overrides.deleteUser(uid);
    }
  };
  const service = createAccountDeletionService({
    ledger, firestorePurger, authAdmin,
    now: () => '2026-12-30T10:00:00.000Z'
  });
  return { service, calls, records };
}

test('runs ordered, verified deletion lifecycle', async () => {
  const h = harness();
  const result = await h.service.process('parent-1');
  assert.deepEqual(result, { status: 'COMPLETED', requestId: 'req-1' });
  assert.deepEqual(h.calls.filter(c => ['tombstone','purge','verify','auth-delete'].includes(c[0])).map(c => c[0]),
    ['tombstone','purge','verify','auth-delete']);
  assert.equal(h.records.get('parent-1').status, S.COMPLETED);
});

test('does not advance if independent tombstone cannot be verified', async () => {
  const h = harness({ tombstone: async () => ({ verified: false }) });
  await assert.rejects(h.service.process('parent-1'), e => e.code === 'failed-precondition');
  assert.equal(h.records.get('parent-1').status, S.REQUESTED);
  assert.equal(h.calls.some(c => c[0] === 'purge'), false);
});

test('does not delete Auth user when Firestore purge verification fails', async () => {
  const h = harness({ verify: async () => false });
  await assert.rejects(h.service.process('parent-1'), e => e.code === 'failed-precondition');
  assert.equal(h.records.get('parent-1').status, S.TOMBSTONED);
  assert.equal(h.calls.some(c => c[0] === 'auth-delete'), false);
});

test('keeps Firestore-purged state when Auth deletion fails for retry', async () => {
  const h = harness({ deleteUser: async () => { throw new Error('temporary Auth outage'); } });
  await assert.rejects(h.service.process('parent-1'), /temporary Auth outage/);
  assert.equal(h.records.get('parent-1').status, S.FIRESTORE_PURGED);
});

test('treats an already missing Auth user as an idempotent success', async () => {
  const h = harness({ deleteUser: async () => {
    const error = new Error('not found');
    error.code = 'auth/user-not-found';
    throw error;
  } });
  assert.equal((await h.service.process('parent-1')).status, S.COMPLETED);
});

test('completed request is idempotent and performs no more destructive work', async () => {
  const h = harness();
  await h.service.process('parent-1');
  const before = h.calls.length;
  assert.equal((await h.service.process('parent-1')).status, S.COMPLETED);
  assert.equal(h.calls.length, before);
});

test('rejects invalid UIDs and missing deletion requests', async () => {
  const h = harness();
  await assert.rejects(h.service.process('../other'), e => e.code === 'invalid-argument');
  await assert.rejects(h.service.process('unknown'), e => e.code === 'not-found');
});

test('rejects incomplete adapter wiring', () => {
  assert.throws(() => createAccountDeletionService({}), /adapters are required/);
});


test('retries safely when tombstone succeeds but state transition write fails', async () => {
  const h = harness({ transitionFailures: 1 });
  await assert.rejects(h.service.process('parent-1'), /temporary ledger write failure/);
  assert.equal(h.records.get('parent-1').status, S.REQUESTED);
  assert.equal(h.calls.some(c => c[0] === 'purge'), false);
  assert.equal((await h.service.process('parent-1')).status, S.COMPLETED);
  assert.equal(h.calls.filter(c => c[0] === 'tombstone').length, 2);
});

test('retries safely when Firestore purge succeeds but ledger transition fails', async () => {
  const h = harness({ transitionFailureAt: [2] });
  await assert.rejects(h.service.process('parent-1'), /temporary ledger write failure/);
  assert.equal(h.records.get('parent-1').status, S.TOMBSTONED);
  assert.equal((await h.service.process('parent-1')).status, S.COMPLETED);
  assert.equal(h.calls.filter(c => c[0] === 'purge').length, 2);
});

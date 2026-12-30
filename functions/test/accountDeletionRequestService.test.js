import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createAccountDeletionRequestService,
  createFirestoreDeletionGate,
  AccountDeletionRequestError
} from '../src/accountDeletionRequestService.js';

function setup({ existing = null, parent = { exists: true, data: { uid: 'parent-1' } }, deletionGate = null, now = 1_800_000_000_000 } = {}) {
  const calls = [];
  let record = existing;
  const service = createAccountDeletionRequestService({
    now: () => now,
    deletionGate,
    createRequestId: () => 'server-request-id-123',
    ledger: {
      async get(uid) { calls.push(['ledger.get', uid]); return record; },
      async createRequest(input) {
        calls.push(['ledger.createRequest', input]);
        record = { ...input, status: 'REQUESTED' };
        return record;
      }
    },
    parentProfileReader: {
      async get(uid) { calls.push(['parent.get', uid]); return parent; }
    }
  });
  return { service, calls, getRecord: () => record };
}

test('creates a durable request only for a verified parent with recent authentication', async () => {
  const { service, calls, getRecord } = setup();
  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000 - 120
  });
  assert.equal(result.status, 'REQUESTED');
  assert.equal(result.alreadyRequested, false);
  assert.equal(getRecord().requestId, 'server-request-id-123');
  assert.deepEqual(calls.map(call => call[0]), ['ledger.get', 'parent.get', 'ledger.createRequest']);
});

test('rejects unverified, stale, future, or invalid authentication claims', async () => {
  const { service } = setup();
  await assert.rejects(service.request({
    uid: 'parent-1', emailVerified: false, authTime: 1_800_000_000
  }), error => error instanceof AccountDeletionRequestError && error.code === 'permission-denied');
  for (const authTime of [1_800_000_000 - 301, 1_800_000_000 + 10, 'recent']) {
    await assert.rejects(service.request({
      uid: 'parent-1', emailVerified: true, authTime
    }), error => error.code === 'failed-precondition');
  }
});

test('rejects accounts without a parent profile and malformed UIDs', async () => {
  const missing = setup({ parent: { exists: false } });
  await assert.rejects(missing.service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  }), error => error.code === 'not-found');
  const { service } = setup();
  await assert.rejects(service.request({
    uid: '../other', emailVerified: true, authTime: 1_800_000_000
  }), error => error.code === 'invalid-argument');
});

test('repeated requests return the existing request without creating a second ID', async () => {
  const { service, calls } = setup({
    existing: { requestId: 'original-request', status: 'TOMBSTONED' }
  });
  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  });
  assert.equal(result.requestId, 'original-request');
  assert.equal(result.alreadyRequested, true);
  assert.equal(calls.some(call => call[0] === 'ledger.createRequest'), false);
});

test('completed requests remain terminal and are not recreated', async () => {
  const { service } = setup({
    existing: { requestId: 'completed-request', status: 'COMPLETED' }
  });
  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  });
  assert.deepEqual(result, {
    status: 'COMPLETED', requestId: 'completed-request', alreadyRequested: true
  });
});

test('concurrent request creation returns the winning durable request', async () => {
  let reads = 0;
  const winner = { uid: 'parent-1', requestId: 'winner-request-123', status: 'TOMBSTONED' };
  const service = createAccountDeletionRequestService({
    now: () => 1_800_000_000_000,
    createRequestId: () => 'losing-request-456',
    parentProfileReader: { async get() { return { exists: true, data: { uid: 'parent-1' } }; } },
    ledger: {
      async get() {
        reads++;
        return reads === 1 ? null : winner;
      },
      async createRequest() {
        // Another invocation wins after our initial read but before our
        // create-if-absent write.
        throw Object.assign(new Error('already exists'), { code: 'already-exists' });
      }
    }
  });

  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  });
  assert.equal(reads, 2);
  assert.equal(result.requestId, 'winner-request-123');
  assert.equal(result.alreadyRequested, true);
});


test('repeated pending requests restore the Firestore write gate before returning', async () => {
  const gateCalls = [];
  const { service, calls } = setup({
    existing: { requestId: 'original-request', status: 'TOMBSTONED', createdAt: '2026-12-30T10:00:00.000Z' },
    deletionGate: { async lock(input) { gateCalls.push(input); return { requestId: input.requestId, alreadyLocked: false }; } }
  });
  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  });
  assert.equal(result.requestId, 'original-request');
  assert.equal(result.alreadyRequested, true);
  assert.deepEqual(gateCalls, [{
    uid: 'parent-1',
    requestId: 'original-request',
    requestedAt: '2026-12-30T10:00:00.000Z'
  }]);
  assert.equal(calls.some(call => call[0] === 'ledger.createRequest'), false);
});


test('Firestore tombstone preserves the request ID across external-ledger retries', async () => {
  const documents = new Map([['parents/parent-1', { email: 'parent@example.test' }]]);
  const db = {
    doc(path) { return { path }; },
    async runTransaction(callback) {
      const writes = [];
      const tx = {
        async get(ref) {
          const value = documents.get(ref.path);
          return { exists: value !== undefined, data: () => value };
        },
        create(ref, value) { writes.push({ type: 'create', path: ref.path, value }); },
        update(ref, value) { writes.push({ type: 'update', path: ref.path, value }); }
      };
      const result = await callback(tx);
      for (const write of writes) {
        if (write.type === 'create' && documents.has(write.path)) {
          throw Object.assign(new Error('already exists'), { code: 'already-exists' });
        }
        documents.set(write.path, write.type === 'update'
          ? { ...documents.get(write.path), ...write.value }
          : write.value);
      }
      return result;
    }
  };
  const gate = createFirestoreDeletionGate({ db, serverTimestamp: () => 'SERVER_TIME' });
  const first = await gate.lock({
    uid: 'parent-1', requestId: 'first-request-id', requestedAt: '2026-12-30T12:00:00.000Z'
  });
  assert.equal(first.requestId, 'first-request-id');

  // Simulate the external ledger write failing after Firestore committed.
  const retry = await gate.lock({
    uid: 'parent-1', requestId: 'new-random-request-id', requestedAt: '2026-12-30T12:01:00.000Z'
  });
  assert.equal(retry.requestId, 'first-request-id');
  assert.equal(documents.get('parents/parent-1').deletionRequestId, 'first-request-id');
  assert.equal(documents.get('deletionRequests/parent-1').requestId, 'first-request-id');
});

test('request service retries the external ledger with the canonical Firestore tombstone ID', async () => {
  const documents = new Map([['parents/parent-1', { email: 'parent@example.test' }]]);
  const db = {
    doc(path) { return { path }; },
    async runTransaction(callback) {
      const writes = [];
      const tx = {
        async get(ref) {
          const value = documents.get(ref.path);
          return { exists: value !== undefined, data: () => value };
        },
        create(ref, value) { writes.push({ type: 'create', path: ref.path, value }); },
        update(ref, value) { writes.push({ type: 'update', path: ref.path, value }); }
      };
      const result = await callback(tx);
      for (const write of writes) {
        if (write.type === 'create' && documents.has(write.path)) {
          throw Object.assign(new Error('already exists'), { code: 'already-exists' });
        }
        documents.set(write.path, write.type === 'update'
          ? { ...documents.get(write.path), ...write.value }
          : write.value);
      }
      return result;
    }
  };
  const gate = createFirestoreDeletionGate({ db, serverTimestamp: () => 'SERVER_TIME' });
  let idSequence = 0;
  let attempts = 0;
  let durableRecord = null;
  const service = createAccountDeletionRequestService({
    now: () => 1_800_000_000_000,
    createRequestId: () => `fresh-random-id-${++idSequence}`,
    deletionGate: gate,
    parentProfileReader: { async get() { return { exists: true, data: { uid: 'parent-1' } }; } },
    ledger: {
      async get() { return durableRecord; },
      async createRequest(input) {
        attempts++;
        if (attempts === 1) throw new Error('temporary object storage failure');
        durableRecord = { ...input, status: 'REQUESTED' };
        return durableRecord;
      }
    }
  });
  const auth = { uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000 };
  await assert.rejects(service.request(auth), /temporary object storage failure/);
  const result = await service.request(auth);
  assert.equal(idSequence, 2);
  assert.equal(result.requestId, 'fresh-random-id-1');
  assert.equal(durableRecord.requestId, 'fresh-random-id-1');
  assert.equal(documents.get('deletionRequests/parent-1').requestId, 'fresh-random-id-1');
  assert.equal(attempts, 2);
});


test('already-exists race winner must match the permanent Firestore tombstone', async () => {
  let reads = 0;
  const winner = { uid: 'parent-1', requestId: 'winner-request-123', status: 'TOMBSTONED' };
  const gateCalls = [];
  const service = createAccountDeletionRequestService({
    now: () => 1_800_000_000_000,
    createRequestId: () => 'losing-request-456',
    parentProfileReader: { async get() { return { exists: true, data: { uid: 'parent-1' } }; } },
    deletionGate: {
      async lock(input) {
        gateCalls.push(input);
        return { requestId: 'different-tombstone-id' };
      }
    },
    ledger: {
      async get() { reads++; return reads === 1 ? null : winner; },
      async createRequest() {
        throw Object.assign(new Error('already exists'), { code: 'already-exists' });
      }
    }
  });

  await assert.rejects(service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  }), error => error instanceof AccountDeletionRequestError && error.code === 'failed-precondition');
  assert.equal(gateCalls.length, 2);
  assert.equal(gateCalls[0].requestId, 'losing-request-456');
  assert.equal(gateCalls[1].requestId, winner.requestId);
});

test('pending deletion retry remains recoverable after the parent tree has been purged', async () => {
  let gateInput;
  const service = createAccountDeletionRequestService({
    now: () => 1_800_000_000_000,
    parentProfileReader: {
      async get() { throw new Error('parent reader must not be called for a durable pending request'); }
    },
    deletionGate: {
      async lock(input) {
        gateInput = input;
        return { requestId: 'stable-tombstone-id' };
      }
    },
    ledger: {
      async get() {
        return {
          requestId: 'stable-tombstone-id',
          status: 'FIRESTORE_PURGED',
          createdAt: '2026-12-30T10:00:00.000Z'
        };
      },
      async createRequest() { throw new Error('must not create a second request'); }
    }
  });

  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  });
  assert.equal(result.status, 'FIRESTORE_PURGED');
  assert.equal(result.requestId, 'stable-tombstone-id');
  assert.equal(gateInput.requestId, 'stable-tombstone-id');
});


test('rebuilds a missing workflow ledger from the permanent tombstone after parent purge', async () => {
  const documents = new Map([['deletionRequests/parent-1', {
    requestId: 'permanent-request-id', status: 'FIRESTORE_PURGED',
    requestedAtIso: '2026-12-30T10:00:00.000Z', schemaVersion: 1
  }]]);
  const db = {
    doc(path) { return { path }; },
    async runTransaction(callback) {
      const writes = [];
      const tx = {
        async get(ref) {
          const value = documents.get(ref.path);
          return { exists: value !== undefined, data: () => value };
        },
        create(ref, value) { writes.push({ type: 'create', path: ref.path, value }); },
        update(ref, value) { writes.push({ type: 'update', path: ref.path, value }); }
      };
      const result = await callback(tx);
      for (const write of writes) {
        if (write.type === 'create' && documents.has(write.path)) {
          throw Object.assign(new Error('already exists'), { code: 'already-exists' });
        }
        documents.set(write.path, write.type === 'update'
          ? { ...documents.get(write.path), ...write.value }
          : write.value);
      }
      return result;
    }
  };
  const gate = createFirestoreDeletionGate({ db, serverTimestamp: () => 'SERVER_TIME' });
  let recoveredRecord;
  const service = createAccountDeletionRequestService({
    now: () => 1_800_000_000_000,
    createRequestId: () => 'newly-generated-id',
    deletionGate: gate,
    parentProfileReader: {
      async get() { throw new Error('transactional tombstone recovery must not require parent profile'); }
    },
    ledger: {
      async get() { return null; },
      async createRequest(input) {
        recoveredRecord = { ...input, status: 'REQUESTED' };
        return recoveredRecord;
      }
    }
  });

  const result = await service.request({
    uid: 'parent-1', emailVerified: true, authTime: 1_800_000_000
  });
  assert.equal(result.requestId, 'permanent-request-id');
  assert.equal(result.status, 'REQUESTED');
  assert.equal(recoveredRecord.status, 'REQUESTED');
  assert.equal(recoveredRecord.requestId, 'permanent-request-id');
  assert.equal(documents.has('parents/parent-1'), false);
  assert.equal(documents.get('deletionRequests/parent-1').requestId, 'permanent-request-id');
});

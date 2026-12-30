import test from 'node:test';
import assert from 'node:assert/strict';
import { runAccountDeletionRetryBatch } from '../src/accountDeletionRetryWorker.js';

test('processes each pending account independently and continues after one failure', async () => {
  const calls = [];
  const result = await runAccountDeletionRetryBatch({
    ledger: { async listPending({ limit }) {
      assert.equal(limit, 20);
      return [{ uid: 'parent-a' }, { uid: 'parent-b' }, { uid: 'parent-c' }];
    } },
    deletionService: { async process(uid) {
      calls.push(uid);
      if (uid === 'parent-b') throw Object.assign(new Error('private provider detail'), { code: 'unavailable' });
      return { status: 'COMPLETED' };
    } },
    limit: 20
  });
  assert.deepEqual(calls, ['parent-a', 'parent-b', 'parent-c']);
  assert.equal(result.scanned, 3);
  assert.equal(result.completed, 2);
  assert.equal(result.retryPending, 1);
  assert.equal(result.results[1].errorCode, 'unavailable');
  assert.equal(JSON.stringify(result).includes('private provider detail'), false);
});

test('rejects unsafe batch sizes and missing dependencies', async () => {
  await assert.rejects(runAccountDeletionRetryBatch({ ledger: {}, deletionService: {}, limit: 0 }), /required|limit/i);
  await assert.rejects(runAccountDeletionRetryBatch({
    ledger: { listPending() {} }, deletionService: { process() {} }, limit: 101
  }), /limit/i);
});

test('skips malformed ledger entries without invoking deletion service', async () => {
  let invoked = false;
  const result = await runAccountDeletionRetryBatch({
    ledger: { async listPending() { return [{ uid: '../other' }, null]; } },
    deletionService: { async process() { invoked = true; return { status: 'COMPLETED' }; } }
  });
  assert.equal(invoked, false);
  assert.equal(result.skipped, 2);
});

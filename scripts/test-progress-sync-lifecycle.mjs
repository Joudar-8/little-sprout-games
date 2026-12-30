import test from 'node:test';
import assert from 'node:assert/strict';
import { createProgressSyncLifecycle } from '../src/progressSyncLifecycle.js';

class FakeTarget {
  listeners = new Map();
  addEventListener(name, callback) {
    const callbacks = this.listeners.get(name) || new Set();
    callbacks.add(callback);
    this.listeners.set(name, callbacks);
  }
  removeEventListener(name, callback) {
    this.listeners.get(name)?.delete(callback);
  }
  dispatch(name) {
    for (const callback of this.listeners.get(name) || []) callback();
  }
  listenerCount(name) { return this.listeners.get(name)?.size || 0; }
}
const flush = () => new Promise((resolve) => queueMicrotask(resolve));

test('sync runs on startup, network recovery, and app foreground events', async () => {
  const windowTarget = new FakeTarget();
  const documentTarget = new FakeTarget();
  documentTarget.visibilityState = 'visible';
  const navigatorTarget = { onLine: true };
  const identity = { uid: 'parent_1', emailVerified: true };
  const store = { id: 'store' };
  const calls = [];
  createProgressSyncLifecycle({
    getIdentity: () => identity, getStore: () => store,
    sync: async (id, currentStore) => calls.push([id.uid, currentStore.id]),
    windowTarget, documentTarget, navigatorTarget
  });
  await flush();
  windowTarget.dispatch('online');
  windowTarget.dispatch('focus');
  windowTarget.dispatch('pageshow');
  documentTarget.dispatch('visibilitychange');
  await flush();
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[0], ['parent_1', 'store']);
  assert.deepEqual(calls[1], ['parent_1', 'store']);
});

test('offline and hidden states suppress sync until online or visible', async () => {
  const windowTarget = new FakeTarget();
  const documentTarget = new FakeTarget();
  documentTarget.visibilityState = 'hidden';
  const navigatorTarget = { onLine: false };
  let calls = 0;
  createProgressSyncLifecycle({
    getIdentity: () => ({ uid: 'parent_1', emailVerified: true }),
    getStore: () => ({}), sync: () => { calls += 1; },
    windowTarget, documentTarget, navigatorTarget
  });
  await flush();
  assert.equal(calls, 0);
  navigatorTarget.onLine = true;
  windowTarget.dispatch('online');
  await flush();
  assert.equal(calls, 0);
  documentTarget.visibilityState = 'visible';
  documentTarget.dispatch('visibilitychange');
  await flush();
  assert.equal(calls, 1);
});

test('guest, unverified, or absent identities never sync', async () => {
  const windowTarget = new FakeTarget();
  const documentTarget = new FakeTarget();
  documentTarget.visibilityState = 'visible';
  let identity = null;
  let calls = 0;
  createProgressSyncLifecycle({
    getIdentity: () => identity, getStore: () => ({}), sync: () => { calls += 1; },
    windowTarget, documentTarget, navigatorTarget: { onLine: true }
  });
  await flush();
  identity = { uid: 'parent_1', emailVerified: false };
  windowTarget.dispatch('focus');
  await flush();
  assert.equal(calls, 0);
  identity = { uid: 'parent_1', emailVerified: true };
  windowTarget.dispatch('focus');
  await flush();
  assert.equal(calls, 1);
});

test('dispose removes all lifecycle listeners and prevents future sync', async () => {
  const windowTarget = new FakeTarget();
  const documentTarget = new FakeTarget();
  documentTarget.visibilityState = 'visible';
  let calls = 0;
  const dispose = createProgressSyncLifecycle({
    getIdentity: () => ({ uid: 'parent_1', emailVerified: true }),
    getStore: () => ({}), sync: () => { calls += 1; },
    windowTarget, documentTarget, navigatorTarget: { onLine: true }
  });
  await flush();
  dispose();
  windowTarget.dispatch('online');
  windowTarget.dispatch('focus');
  windowTarget.dispatch('pageshow');
  documentTarget.dispatch('visibilitychange');
  await flush();
  assert.equal(calls, 1);
  assert.equal(windowTarget.listenerCount('online'), 0);
  assert.equal(windowTarget.listenerCount('focus'), 0);
  assert.equal(windowTarget.listenerCount('pageshow'), 0);
  assert.equal(documentTarget.listenerCount('visibilitychange'), 0);
});

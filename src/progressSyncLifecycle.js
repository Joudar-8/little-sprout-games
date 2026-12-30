/**
 * Retry queued learning progress when connectivity returns or the app becomes
 * active again. This deliberately uses no timer: retries remain bounded by the
 * outbox backoff and are triggered by real lifecycle/connectivity events.
 */
export function createProgressSyncLifecycle({
  getIdentity,
  getStore,
  sync,
  windowTarget = globalThis.window,
  documentTarget = globalThis.document,
  navigatorTarget = globalThis.navigator,
  onError = (error) => console.warn('Progress sync lifecycle failed:', error?.message || error)
}) {
  if (typeof getIdentity !== 'function' || typeof getStore !== 'function' || typeof sync !== 'function') {
    throw new TypeError('Progress sync lifecycle requires identity, store, and sync callbacks.');
  }
  if (!windowTarget?.addEventListener || !windowTarget?.removeEventListener
    || !documentTarget?.addEventListener || !documentTarget?.removeEventListener) {
    throw new TypeError('Progress sync lifecycle requires window and document event targets.');
  }

  let disposed = false;
  let queued = false;

  const schedule = () => {
    if (disposed || queued || navigatorTarget?.onLine === false
      || documentTarget.visibilityState === 'hidden') return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      if (disposed || navigatorTarget?.onLine === false
        || documentTarget.visibilityState === 'hidden') return;
      const identity = getIdentity();
      if (!identity?.uid || identity.emailVerified !== true) return;
      try {
        Promise.resolve(sync(identity, getStore())).catch(onError);
      } catch (error) {
        onError(error);
      }
    });
  };

  const onVisibilityChange = () => {
    if (documentTarget.visibilityState === 'visible') schedule();
  };

  windowTarget.addEventListener('online', schedule);
  windowTarget.addEventListener('focus', schedule);
  windowTarget.addEventListener('pageshow', schedule);
  documentTarget.addEventListener('visibilitychange', onVisibilityChange);
  schedule();

  return () => {
    if (disposed) return;
    disposed = true;
    windowTarget.removeEventListener('online', schedule);
    windowTarget.removeEventListener('focus', schedule);
    windowTarget.removeEventListener('pageshow', schedule);
    documentTarget.removeEventListener('visibilitychange', onVisibilityChange);
  };
}

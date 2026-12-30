const UID_PATTERN = /^[A-Za-z0-9_-]{1,128}$/;

/**
 * Firestore Admin SDK adapter for the account-deletion orchestrator.
 * Uses recursiveDelete so nested collections are not left behind when the
 * parent document is removed. No client security-rule bypass is exposed.
 */
export function createFirestoreAccountPurger(db) {
  if (!db?.doc || typeof db.recursiveDelete !== 'function') {
    throw new TypeError('A Firestore Admin instance with recursiveDelete is required.');
  }

  function parentRef(uid) {
    if (typeof uid !== 'string' || !UID_PATTERN.test(uid)) {
      const error = new Error('A valid parent UID is required.');
      error.code = 'invalid-argument';
      throw error;
    }
    return db.doc(`parents/${uid}`);
  }

  async function purgeParentTree(uid) {
    const ref = parentRef(uid);
    // Admin recursiveDelete traverses subcollections, including collections
    // whose parent document is also being removed.
    await db.recursiveDelete(ref);
  }

  async function verifyParentTreeAbsent(uid) {
    const ref = parentRef(uid);
    const root = await ref.get();
    if (root.exists) return false;

    // A deleted parent document can still have orphaned subcollections in
    // Firestore. Check every direct child collection as an additional guard.
    const childCollections = await ref.listCollections();
    for (const collection of childCollections) {
      const remaining = await collection.limit(1).get();
      if (!remaining.empty) return false;
    }
    return true;
  }

  return Object.freeze({ purgeParentTree, verifyParentTreeAbsent });
}

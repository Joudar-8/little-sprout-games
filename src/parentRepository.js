import {
  collection,
  doc,
  getDocs,
  runTransaction,
  serverTimestamp
} from 'firebase/firestore';
import { initializeLocalFirebase } from './firebase.js';

const SUPPORTED_LANGUAGES = new Set([
  'en-US', 'en-GB', 'ar', 'de-DE', 'fr-FR', 'sk-SK', 'cs-CZ', 'hu-HU'
]);

function requireVerifiedParent(uid) {
  const { auth, firestore } = initializeLocalFirebase();
  const user = auth.currentUser;
  if (!user || !user.emailVerified || user.uid !== uid) {
    throw new Error('A matching verified parent session is required.');
  }
  if (!user.email) throw new Error('The verified parent account has no email address.');
  return { auth, firestore, user };
}

function timestampToIso(value, fieldName) {
  if (!value || typeof value.toDate !== 'function') {
    throw new Error(`Cloud child profile has an invalid ${fieldName} timestamp.`);
  }
  const date = value.toDate();
  if (!(date instanceof Date) || !Number.isFinite(date.getTime())) {
    throw new Error(`Cloud child profile has an invalid ${fieldName} timestamp.`);
  }
  return date.toISOString();
}

function normalizeChildInput(child) {
  const nickname = String(child?.nickname || '').trim();
  const ageLevel = Number(child?.age_level);
  const interfaceLanguage = String(child?.interface_language || '');
  const learningLanguage = String(child?.learning_language || '');
  const audioLanguage = String(child?.audio_language || '');

  if (typeof child?.child_id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(child.child_id)) {
    throw new TypeError('A valid child profile ID is required.');
  }
  if (!nickname || nickname.length > 24) throw new TypeError('Child nickname must contain 1–24 characters.');
  if (!Number.isInteger(ageLevel) || ageLevel < 1 || ageLevel > 3) {
    throw new TypeError('Child age level must be between 1 and 3.');
  }
  for (const language of [interfaceLanguage, learningLanguage, audioLanguage]) {
    if (!SUPPORTED_LANGUAGES.has(language)) throw new TypeError('Child profile contains an unsupported language.');
  }

  return { nickname, ageLevel, interfaceLanguage, learningLanguage, audioLanguage };
}

/**
 * Parent-scoped Firestore repository. It intentionally syncs profile metadata
 * only; learning progress, purchases, and deletion remain server-controlled.
 */
export async function ensureParentProfile(identity) {
  if (!identity?.uid || !identity.emailVerified) {
    throw new Error('A verified parent identity is required.');
  }
  const { firestore, user } = requireVerifiedParent(identity.uid);
  const parentRef = doc(firestore, 'parents', user.uid);

  await runTransaction(firestore, async (transaction) => {
    const snapshot = await transaction.get(parentRef);
    if (snapshot.exists()) {
      const existingEmail = String(snapshot.data().email || '').trim().toLowerCase();
      const authenticatedEmail = String(user.email || '').trim().toLowerCase();
      if (existingEmail !== authenticatedEmail) {
        throw new Error('The stored parent email does not match the verified account. Account recovery is required.');
      }
      return;
    }

    transaction.set(parentRef, {
      email: user.email.trim().toLowerCase(),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      schemaVersion: 1
    });
  });

  return Object.freeze({ parentId: user.uid, email: user.email.trim().toLowerCase() });
}

export async function listParentChildProfiles(parentId) {
  const { firestore } = requireVerifiedParent(parentId);
  const childrenRef = collection(firestore, 'parents', parentId, 'children');
  const snapshot = await getDocs(childrenRef);

  return snapshot.docs.map((childDoc) => {
    const data = childDoc.data();
    if (typeof data.nickname !== 'string' || !data.nickname.trim()
      || !Number.isInteger(data.ageLevel) || data.ageLevel < 1 || data.ageLevel > 3
      || !SUPPORTED_LANGUAGES.has(data.interfaceLanguage)
      || !SUPPORTED_LANGUAGES.has(data.learningLanguage)
      || !SUPPORTED_LANGUAGES.has(data.audioLanguage)
      || data.schemaVersion !== 1) {
      throw new Error('A cloud child profile contains invalid or unsupported profile data.');
    }
    return {
      child_id: childDoc.id,
      parent_id: parentId,
      nickname: data.nickname,
      age_level: data.ageLevel,
      unlocked_levels: Array.from({ length: data.ageLevel }, (_, index) => index + 1),
      interface_language: data.interfaceLanguage,
      learning_language: data.learningLanguage,
      audio_language: data.audioLanguage,
      created_at: timestampToIso(data.createdAt, 'createdAt'),
      updated_at: timestampToIso(data.updatedAt, 'updatedAt'),
      cloud_synced: true
    };
  });
}

export async function saveParentChildProfile(parentId, child) {
  const { firestore } = requireVerifiedParent(parentId);
  const normalized = normalizeChildInput(child);
  const childRef = doc(firestore, 'parents', parentId, 'children', child.child_id);

  await runTransaction(firestore, async (transaction) => {
    const snapshot = await transaction.get(childRef);
    const now = serverTimestamp();
    if (snapshot.exists()) {
      const existing = snapshot.data();
      if (!existing.createdAt || typeof existing.createdAt.toDate !== 'function'
        || existing.schemaVersion !== 1) {
        throw new Error('The existing child profile has an unsupported schema.');
      }
      transaction.update(childRef, {
        nickname: normalized.nickname,
        ageLevel: normalized.ageLevel,
        interfaceLanguage: normalized.interfaceLanguage,
        learningLanguage: normalized.learningLanguage,
        audioLanguage: normalized.audioLanguage,
        updatedAt: now
      });
      return;
    }

    transaction.set(childRef, {
      ...normalized,
      createdAt: now,
      updatedAt: now,
      schemaVersion: 1
    });
  });

  return child.child_id;
}

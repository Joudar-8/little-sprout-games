import {
  createUserWithEmailAndPassword,
  EmailAuthProvider,
  indexedDBLocalPersistence,
  onAuthStateChanged,
  reauthenticateWithCredential,
  reload,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { initializeLocalFirebase } from './firebase.js';

let authPersistenceReady = null;

async function getReadyAuth() {
  const { auth } = initializeLocalFirebase();

  if (!authPersistenceReady) {
    authPersistenceReady = setPersistence(auth, indexedDBLocalPersistence).catch((error) => {
      authPersistenceReady = null;
      throw error;
    });
  }

  await authPersistenceReady;
  return auth;
}

function normalizeIdentity(user) {
  if (!user) return null;
  return Object.freeze({
    uid: user.uid,
    email: user.email || null,
    emailVerified: Boolean(user.emailVerified)
  });
}

function validateCredentials(email, password) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error('Enter a valid email address.');
  }
  if (typeof password !== 'string' || password.length < 6) {
    throw new Error('Password must contain at least 6 characters.');
  }
  return normalizedEmail;
}

/**
 * Firebase Authentication service for the local Emulator Suite only.
 * This module does not create parent Firestore documents or migrate local data.
 */
export async function registerParentCredentials({ email, password }) {
  const normalizedEmail = validateCredentials(email, password);
  const auth = await getReadyAuth();
  const credential = await createUserWithEmailAndPassword(auth, normalizedEmail, password);

  let verificationEmailSent = true;
  try {
    await sendEmailVerification(credential.user);
  } catch {
    // The Auth account exists; the caller can offer a resend action.
    verificationEmailSent = false;
  }

  const identity = normalizeIdentity(credential.user);
  // Do not retain an authenticated session while the email is unverified.
  await signOut(auth);

  return Object.freeze({ identity, verificationEmailSent });
}

export async function signInParentCredentials({ email, password }) {
  const normalizedEmail = validateCredentials(email, password);
  const auth = await getReadyAuth();
  const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);

  // Firebase Auth may authenticate an account before its email is verified.
  // Do not let an unverified identity proceed into the parent application.
  if (!credential.user.emailVerified) {
    await signOut(auth);
    const error = new Error('Verify your email address before signing in.');
    error.code = 'auth/email-not-verified';
    throw error;
  }

  return normalizeIdentity(credential.user);
}

/**
 * Reauthenticate the currently signed-in, verified parent before a sensitive
 * action such as importing guest learning data. The password is used only to
 * create an in-memory Firebase credential and is never persisted.
 */
export async function reauthenticateParentAccount(password, expectedUid = null) {
  if (typeof password !== 'string' || password.length < 6) {
    throw new Error('Enter your parent account password.');
  }
  const auth = await getReadyAuth();
  const user = auth.currentUser;
  if (!user || !user.email || !user.emailVerified) {
    const error = new Error('A verified parent account must be signed in.');
    error.code = 'auth/parent-not-verified';
    throw error;
  }
  if (expectedUid && user.uid !== expectedUid) {
    const error = new Error('The signed-in parent account has changed.');
    error.code = 'auth/parent-account-mismatch';
    throw error;
  }
  const credential = EmailAuthProvider.credential(user.email, password);
  await reauthenticateWithCredential(user, credential);
  await reload(user);
  if (!user.emailVerified || (expectedUid && user.uid !== expectedUid)) {
    const error = new Error('Parent account verification could not be confirmed.');
    error.code = 'auth/parent-reauthentication-not-confirmed';
    throw error;
  }
  return normalizeIdentity(user);
}

export async function refreshEmailVerificationStatus() {
  const auth = await getReadyAuth();
  if (!auth.currentUser) throw new Error('No signed-in parent account.');
  await reload(auth.currentUser);
  return normalizeIdentity(auth.currentUser);
}

export async function resendParentVerificationEmail({ email, password }) {
  const normalizedEmail = validateCredentials(email, password);
  const auth = await getReadyAuth();
  const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);

  try {
    await reload(credential.user);
    if (credential.user.emailVerified) return false;
    await sendEmailVerification(credential.user);
    return true;
  } finally {
    // The verification-only flow must never leave a parent session active.
    await signOut(auth);
  }
}

export async function requestParentPasswordReset(email) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error('Enter a valid email address.');
  }
  const auth = await getReadyAuth();
  await sendPasswordResetEmail(auth, normalizedEmail);
}

export async function signOutParentAccount() {
  const auth = await getReadyAuth();
  await signOut(auth);
}

export async function subscribeToParentAuthState(callback) {
  if (typeof callback !== 'function') throw new TypeError('Auth state callback is required.');
  const auth = await getReadyAuth();
  return onAuthStateChanged(auth, (user) => callback(normalizeIdentity(user)));
}

export async function getCurrentParentIdentity() {
  const auth = await getReadyAuth();
  return normalizeIdentity(auth.currentUser);
}

/** Return non-enumerating, user-safe messages; never expose raw Firebase errors. */
export function getSafeAuthErrorMessage(error, operation = 'sign-in') {
  const code = String(error?.code || '');

  if (code === 'auth/network-request-failed') {
    return 'A network error occurred. Check your connection and try again.';
  }
  if (code === 'auth/too-many-requests') {
    return 'Too many attempts. Please wait a while and try again.';
  }
  if (code === 'auth/weak-password') {
    return 'Choose a stronger password with at least 6 characters.';
  }
  if (code === 'auth/invalid-email') {
    return 'Enter a valid email address.';
  }
  if (code === 'auth/email-not-verified') {
    return 'Please verify your email address before signing in. You can resend the verification email.';
  }
  if (operation === 'profile-sync') {
    return 'Your account could not load or save its child profiles. Check your connection and try again.';
  }
  if (operation === 'register') {
    return 'The account could not be created. Check the details or try signing in.';
  }
  return 'The email or password could not be verified. Check your details and try again.';
}

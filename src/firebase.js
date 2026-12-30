import { Capacitor } from '@capacitor/core';
import { getApps, initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { connectFunctionsEmulator, getFunctions } from 'firebase/functions';

const DEMO_PROJECT_ID = 'demo-montisprout-dev';
let localServices = null;

function readPort(value, fallback, name) {
  if (value === undefined || value === '') return fallback;
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid ${name}: expected a TCP port from 1 to 65535.`);
  }
  return port;
}

/**
 * Initializes Firebase only against the local Emulator Suite.
 *
 * This deliberately has no production configuration path. Authentication, Firestore, and Functions remain emulator-only until a separately
 * approved production environment and App Check integration are implemented.
 */
export function initializeLocalFirebase() {
  if (!import.meta.env.DEV) {
    throw new Error('Firebase cloud access is disabled until a separately approved environment is configured.');
  }

  if (import.meta.env.VITE_FIREBASE_PROJECT_ID !== DEMO_PROJECT_ID) {
    throw new Error(`Local Firebase requires VITE_FIREBASE_PROJECT_ID=${DEMO_PROJECT_ID}.`);
  }

  const isNative = Capacitor.isNativePlatform();
  const configuredHost = import.meta.env.VITE_FIREBASE_EMULATOR_HOST?.trim();
  const emulatorHost = configuredHost || (isNative ? '' : '127.0.0.1');

  if (!emulatorHost) {
    throw new Error(
      'Set VITE_FIREBASE_EMULATOR_HOST for Android. Use 10.0.2.2 for the standard Android emulator, or your development computer LAN IP for a physical device.'
    );
  }

  if (/[\s/\\]/.test(emulatorHost)) {
    throw new Error('VITE_FIREBASE_EMULATOR_HOST must be a hostname or IP address without a protocol or path.');
  }

  if (localServices) return localServices;

  const authPort = readPort(import.meta.env.VITE_FIREBASE_AUTH_EMULATOR_PORT, 9099, 'Auth emulator port');
  const firestorePort = readPort(import.meta.env.VITE_FIREBASE_FIRESTORE_EMULATOR_PORT, 8080, 'Firestore emulator port');
  const functionsPort = readPort(import.meta.env.VITE_FIREBASE_FUNCTIONS_EMULATOR_PORT, 5001, 'Functions emulator port');

  const appConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'demo-api-key',
    authDomain: `${DEMO_PROJECT_ID}.firebaseapp.com`,
    projectId: DEMO_PROJECT_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:000000000000:web:0000000000000000000000'
  };

  const app = getApps().find((candidate) => candidate.name === '[DEFAULT]') || initializeApp(appConfig);
  const auth = getAuth(app);
  const firestore = getFirestore(app);
  const functions = getFunctions(app, 'europe-west1');

  connectAuthEmulator(auth, `http://${emulatorHost}:${authPort}`, { disableWarnings: true });
  connectFirestoreEmulator(firestore, emulatorHost, firestorePort);
  connectFunctionsEmulator(functions, emulatorHost, functionsPort);

  localServices = Object.freeze({ app, auth, firestore, functions, emulatorHost, authPort, firestorePort, functionsPort });
  return localServices;
}

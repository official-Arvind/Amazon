'use strict';

import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';
import { getFirestore, enableIndexedDbPersistence } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';


const firebaseConfig = {
  apiKey: "REDACTED_SECRET",
  authDomain: "REDACTED_SECRET",
  projectId: "REDACTED_SECRET",
  storageBucket: "REDACTED_SECRET",
  messagingSenderId: "REDACTED_SECRET",
  appId: "REDACTED_SECRET",
  measurementId: "REDACTED_SECRET"
};

/**
 * Initialize Firebase App
 */
let app;
try {
  app = initializeApp(firebaseConfig);
  console.log('✓ Firebase App initialized successfully');
} catch (error) {
  console.error('✗ Firebase initialization failed:', error);
}

/**
 * Initialize Firebase Authentication
 */
export const auth = getAuth(app);

/**
 * Initialize Firestore Database
 */
export const db = getFirestore(app);

/**
 * Enable Offline Persistence for Firestore
 * Allows app to work offline and sync when connection is restored
 */
enableIndexedDbPersistence(db)
  .then(() => {
    console.log('✓ Firestore offline persistence enabled');
  })
  .catch((err) => {
    if (err.code === 'failed-precondition') {
      console.warn('⚠ Multiple tabs open - offline persistence disabled');
    } else if (err.code === 'unimplemented') {
      console.warn('⚠ Browser does not support offline persistence');
    } else {
      console.error('✗ Offline persistence error:', err);
    }
  });

export default app;
// import { initializeApp } from "firebase/app";
// import { getAuth } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

// const app = initializeApp(firebaseConfig);
// export const auth = getAuth(app);
// export const db = getFirestore(app);
// export const storage = getStorage(app);

console.log('Firebase configuration loaded (placeholder)');

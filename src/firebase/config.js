// src/firebase/config.js
// ──────────────────────────────────────────────────────────────
//  SETUP (Option A — recommended):
//    1. Copy .env.example  →  .env
//    2. Fill in your Firebase project values
//    3. Restart dev server:  npm run dev
//
//  SETUP (Option B — quick test):
//    Replace the placeholder strings below directly.
//
//  Get credentials:
//    Firebase Console → Your Project → Project Settings → Web App
// ──────────────────────────────────────────────────────────────

import { initializeApp } from 'firebase/app';
import { getFirestore }  from 'firebase/firestore';
import { getAuth }       from 'firebase/auth';

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

// Auto-detect if we're using real config or placeholders
export const isFirebaseConfigured = !!(
  firebaseConfig.apiKey && 
  firebaseConfig.apiKey !== 'YOUR_API_KEY' &&
  firebaseConfig.projectId &&
  !firebaseConfig.projectId.includes('your_project_id')
);

// Initialize Firebase only if configured, otherwise provide mocks
let app;
let db;
let auth;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    db  = getFirestore(app);
    auth = getAuth(app);
  } catch (err) {
    console.warn("Firebase initialization failed:", err);
    app = null;
    db = null;
    auth = null;
  }
}

export { db, auth };
export default app;


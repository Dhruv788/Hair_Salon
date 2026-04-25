import { createContext, useContext, useState, useEffect } from 'react';
import { auth, db, isFirebaseConfigured } from '../firebase/config';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

// ── LocalStorage helpers ──────────────────────────────────────────────────
const LS_USERS_KEY   = 'eminence_users_db';
const LS_SESSION_KEY = 'eminence_session';

const getLocalUsers   = () => { try { return JSON.parse(localStorage.getItem(LS_USERS_KEY) || '{}'); } catch { return {}; } };
const saveLocalUser   = (uid, data) => { const u = getLocalUsers(); u[uid] = data; localStorage.setItem(LS_USERS_KEY, JSON.stringify(u)); };
const findByEmail     = (email)     => Object.values(getLocalUsers()).find(u => u.email?.toLowerCase() === email?.toLowerCase()) || null;

// Wrap promise with timeout
const withTimeout = (p, ms = 6000) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('TIMEOUT')), ms))]);

// ── Provider ─────────────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => {
    // Initialise synchronously from localStorage — no delay, no blank screen
    try {
      const saved = localStorage.getItem(LS_SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  // Start as false — we already have the user from localStorage
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) return;
    // Firebase listener runs in the background, updates user if Firebase knows about them
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          let role = 'user';
          if (db) {
            const snap = await withTimeout(getDoc(doc(db, 'users', fbUser.uid)));
            if (snap.exists()) role = snap.data().role || 'user';
          }
          const user = { uid: fbUser.uid, email: fbUser.email, role, name: fbUser.displayName || '' };
          setCurrentUser(user);
          localStorage.setItem(LS_SESSION_KEY, JSON.stringify(user));
        } catch { /* keep existing session */ }
      }
      // Don't touch loading here — already false
    });
    return unsub;
  }, []);

  const login = async (email, password) => {
    // Try Firebase with timeout
    if (isFirebaseConfigured && auth) {
      try {
        const cred = await withTimeout(signInWithEmailAndPassword(auth, email, password));
        const user = { uid: cred.user.uid, email: cred.user.email, role: 'user', name: cred.user.displayName || '' };
        setCurrentUser(user);
        localStorage.setItem(LS_SESSION_KEY, JSON.stringify(user));
        return user;
      } catch (err) {
        // If it's a specific password error for an existing Firebase user, we can throw.
        // But for anything else (user-not-found, network error, timeout), we should try local fallback.
        if (err.code === 'auth/wrong-password') throw new Error('Incorrect password.');
        console.warn('Firebase login failed, trying local fallback:', err.code || err.message);
      }
    }
    // Local auth fallback (including demo accounts)
    const demos = {
      'admin@eminence.com': { pw: 'admin123', role: 'admin',      name: 'Admin' },
      'super@eminence.com': { pw: 'super123', role: 'superadmin', name: 'Super Admin' },
    };
    const demo = demos[email?.toLowerCase()];
    if (demo) {
      if (demo.pw !== password) throw new Error('Incorrect password.');
      const user = { email, uid: `demo-${email}`, role: demo.role, name: demo.name, isLocal: true };
      setCurrentUser(user);
      localStorage.setItem(LS_SESSION_KEY, JSON.stringify(user));
      return user;
    }
    const stored = findByEmail(email);
    if (!stored)                  throw new Error('No account found with this email. Please register.');
    if (stored.password !== password) throw new Error('Incorrect password.');
    const { password: _, ...session } = stored;
    setCurrentUser(session);
    localStorage.setItem(LS_SESSION_KEY, JSON.stringify(session));
    return session;
  };

  const register = async (email, password, name) => {
    // Try Firebase with timeout
    if (isFirebaseConfigured && auth) {
      try {
        const cred = await withTimeout(createUserWithEmailAndPassword(auth, email, password));
        try {
          if (db) await withTimeout(setDoc(doc(db, 'users', cred.user.uid), { email, name, role: 'user', createdAt: new Date().toISOString() }));
        } catch { /* Firestore optional */ }
        const user = { uid: cred.user.uid, email, name, role: 'user' };
        setCurrentUser(user);
        localStorage.setItem(LS_SESSION_KEY, JSON.stringify(user));
        return user;
      } catch (err) {
        if (err.code === 'auth/email-already-in-use') throw new Error('This email is already registered. Please log in.');
        if (err.code === 'auth/weak-password')         throw new Error('Password must be at least 6 characters.');
        if (err.code === 'auth/invalid-email')          throw new Error('Please enter a valid email address.');
        // Timeout / domain error → local fallback
      }
    }
    // Local register fallback
    if (findByEmail(email)) throw new Error('This email is already registered. Please log in.');
    if (password.length < 6) throw new Error('Password must be at least 6 characters.');
    const uid = `local-${Date.now()}`;
    saveLocalUser(uid, { uid, email, name, password, role: 'user', createdAt: new Date().toISOString(), isLocal: true });
    const session = { uid, email, name, role: 'user', isLocal: true };
    setCurrentUser(session);
    localStorage.setItem(LS_SESSION_KEY, JSON.stringify(session));
    return session;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem(LS_SESSION_KEY);
    if (isFirebaseConfigured && auth) signOut(auth).catch(() => {});
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

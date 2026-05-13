import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

const pluginFirebaseConfig = typeof window !== 'undefined' && window.CGAISettings?.firebase ? window.CGAISettings.firebase : {};
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || pluginFirebaseConfig.apiKey || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || pluginFirebaseConfig.authDomain || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || pluginFirebaseConfig.projectId || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || pluginFirebaseConfig.storageBucket || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || pluginFirebaseConfig.messagingSenderId || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || pluginFirebaseConfig.appId || '',
};

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean);

let app = null;
let auth = null;
let db = null;

if (hasFirebaseConfig) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
}

async function createUserDocument(userData) {
  if (!db) return null;

  const { uid, email, displayName = '' } = userData;
  const userRef = doc(db, 'users', uid);
  const snapshot = await getDoc(userRef);

  if (snapshot.exists()) {
    return snapshot.data();
  }

  const usersSnapshot = await getDocs(collection(db, 'users'));
  const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase() || '';
  const normalizedEmail = email?.toLowerCase() || '';
  const isAdmin = Boolean(adminEmail && normalizedEmail === adminEmail) || usersSnapshot.empty;
  const approved = isAdmin;

  const profileData = {
    uid,
    email,
    displayName,
    approved,
    isAdmin,
    createdAt: serverTimestamp(),
  };

  await setDoc(userRef, profileData);
  return { uid, email, displayName, approved, isAdmin, createdAt: null };
}

async function getUserProfile(uid) {
  if (!db) return null;
  const snapshot = await getDoc(doc(db, 'users', uid));
  return snapshot.exists() ? snapshot.data() : null;
}

async function getAllUsers() {
  if (!db) return [];
  const snapshot = await getDocs(collection(db, 'users'));
  return snapshot.docs.map((docItem) => ({ uid: docItem.id, ...docItem.data() }));
}

async function updateUserApproval(uid, approved) {
  if (!db) return null;
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { approved });
  const snapshot = await getDoc(userRef);
  return snapshot.exists() ? snapshot.data() : null;
}

export { app, auth, db, hasFirebaseConfig, createUserDocument, getUserProfile, getAllUsers, updateUserApproval }; 

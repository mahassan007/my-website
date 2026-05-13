/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import toast from 'react-hot-toast';
import {
  auth,
  hasFirebaseConfig,
  createUserDocument,
  getUserProfile,
} from '../services/firebase';

const AuthContext = createContext(null);

function mapFirebaseError(error) {
  switch (error?.code) {
    case 'auth/email-already-in-use':
      return 'This email is already in use.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Incorrect email or password.';
    default:
      return error?.message || 'Authentication failed.';
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const isAuthenticated = Boolean(user);

  useEffect(() => {
    if (!hasFirebaseConfig || !auth) {
      setAuthLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);

      if (!nextUser) {
        setProfile(null);
        setIsAdmin(false);
        setIsApproved(false);
        setAuthLoading(false);
        return;
      }

      const userProfile = await getUserProfile(nextUser.uid);
      const profileData = userProfile || (await createUserDocument({
        uid: nextUser.uid,
        email: nextUser.email,
        displayName: nextUser.displayName || '',
      }));

      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase() || '';
      const userEmail = nextUser.email?.toLowerCase() || '';
      const adminStatus = Boolean(adminEmail && userEmail === adminEmail) || profileData?.isAdmin;
      const approvedState = adminStatus || profileData?.approved === true;

      setProfile(profileData);
      setIsAdmin(adminStatus);
      setIsApproved(approvedState);
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  const signUp = async ({ name, email, password }) => {
    if (!hasFirebaseConfig || !auth) {
      throw new Error('Firebase config is missing. Add your Firebase env values first.');
    }

    const credentials = await createUserWithEmailAndPassword(auth, email, password);
    if (name?.trim()) {
      await updateProfile(credentials.user, { displayName: name.trim() });
    }

    await createUserDocument({
      uid: credentials.user.uid,
      email: credentials.user.email,
      displayName: name?.trim() || credentials.user.displayName || '',
    });

    toast.success('Account created successfully.');
    return credentials.user;
  };

  const signIn = async ({ email, password }) => {
    if (!hasFirebaseConfig || !auth) {
      throw new Error('Firebase config is missing. Add your Firebase env values first.');
    }

    const credentials = await signInWithEmailAndPassword(auth, email, password);
    toast.success('Signed in successfully.');
    return credentials.user;
  };

  const logout = async () => {
    if (!auth) return;
    await signOut(auth);
    toast.success('Signed out.');
  };

  const refreshUserProfile = async () => {
    if (!user) return;
    const profileData = await getUserProfile(user.uid);
    if (!profileData) return;

    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL?.toLowerCase() || '';
    const userEmail = user.email?.toLowerCase() || '';
    const adminStatus = Boolean(adminEmail && userEmail === adminEmail) || profileData?.isAdmin;
    const approvedState = adminStatus || profileData?.approved === true;

    setProfile(profileData);
    setIsAdmin(adminStatus);
    setIsApproved(approvedState);
  };

  const value = useMemo(
    () => ({
      user,
      profile,
      isAdmin,
      isApproved,
      authLoading,
      isAuthenticated,
      hasFirebaseConfig,
      signUp,
      signIn,
      logout,
      mapFirebaseError,
      refreshUserProfile,
    }),
    [user, profile, isAdmin, isApproved, authLoading, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

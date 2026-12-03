import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  createdAt: string;
  updatedAt: string;
}

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isPriorityAuthRoute =
    typeof window !== 'undefined' && /^\/(admin|dashboard|contact)/.test(window.location.pathname);

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(isPriorityAuthRoute);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let isCancelled = false;
    let unsubscribe: (() => void) | undefined;

    const initAuthListener = async () => {
      try {
        const [{ onAuthStateChanged }, { doc, getDoc, setDoc }, { auth, db, handleFirestoreError, OperationType }] =
          await Promise.all([
            import('firebase/auth'),
            import('firebase/firestore'),
            import('../lib/firebase'),
          ]);

        if (isCancelled) return;

        unsubscribe = onAuthStateChanged(auth, async (user) => {
          if (isCancelled) return;
          setCurrentUser(user);
          if (user) {
            const userDocPath = `users/${user.uid}`;
            try {
              const userRef = doc(db, 'users', user.uid);
              const snap = await getDoc(userRef);

              if (snap.exists()) {
                setUserProfile(snap.data() as UserProfile);
              } else {
                const newProfile: UserProfile = {
                  uid: user.uid,
                  email: user.email || '',
                  displayName: user.displayName || 'LogicSphere Client',
                  photoURL: user.photoURL || '',
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                };
                await setDoc(userRef, newProfile);
                setUserProfile(newProfile);
              }
            } catch (err) {
              console.error('Error fetching/creating user profile:', err);
              handleFirestoreError(err, OperationType.GET, userDocPath);
            }
          } else {
            setUserProfile(null);
          }
          setLoading(false);
        });
      } catch {
        if (!isCancelled) setLoading(false);
      }
    };

    if (isPriorityAuthRoute) {
      initAuthListener();
      return () => {
        isCancelled = true;
        if (unsubscribe) unsubscribe();
      };
    }

    const timer = window.setTimeout(initAuthListener, 3000);
    return () => {
      isCancelled = true;
      window.clearTimeout(timer);
      if (unsubscribe) unsubscribe();
    };
  }, [isPriorityAuthRoute]);

  const signInWithGoogle = async () => {
    setError(null);
    try {
      const [{ signInWithPopup }, { auth, googleProvider }] = await Promise.all([
        import('firebase/auth'),
        import('../lib/firebase'),
      ]);
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      console.error('Sign-in error:', err);
      const message = err instanceof Error ? err.message : 'Google Sign-In failed. Please try again.';
      setError(message);
      throw err;
    }
  };

  const logout = async () => {
    setError(null);
    try {
      const [{ signOut: firebaseSignOut }, { auth }] = await Promise.all([
        import('firebase/auth'),
        import('../lib/firebase'),
      ]);
      await firebaseSignOut(auth);
      setUserProfile(null);
      setCurrentUser(null);
    } catch (err: unknown) {
      console.error('Sign-out error:', err);
      const message = err instanceof Error ? err.message : 'Logout failed.';
      setError(message);
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        loading,
        signInWithGoogle,
        logout,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

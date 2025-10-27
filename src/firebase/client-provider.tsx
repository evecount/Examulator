
'use client';

import { ReactNode, useState, useEffect, useContext, createContext } from 'react';
import { FirebaseProvider, useAuth } from './provider';
import { initializeFirebase } from '.';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';
import type { User } from 'firebase/auth';

// Create a new context for the user state
const UserContext = createContext<{
  user: User | null | undefined;
  loading: boolean;
  error: Error | undefined;
  isAuthenticated: boolean;
}>({
  user: undefined,
  loading: true,
  error: undefined,
  isAuthenticated: false,
});

// Create a client-side hook to access the user state
export const useUser = () => useContext(UserContext);

function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const [user, loading, error] = useAuthState(auth ?? undefined);
  const isAuthenticated = !!user && !!user.phoneNumber;

  return (
    <UserContext.Provider value={{ user, loading, error, isAuthenticated }}>
      {children}
    </UserContext.Provider>
  );
}

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const { app } = initializeFirebase();
  const [auth, setAuth] = useState<Auth | null>(null);
  const [firestore, setFirestore] = useState<Firestore | null>(null);

  useEffect(() => {
    if (app) {
      setAuth(getAuth(app));
      setFirestore(getFirestore(app));
    }
  }, [app]);

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
        {auth ? <AuthProvider>{children}</AuthProvider> : <>{children}</>}
    </FirebaseProvider>
  );
}

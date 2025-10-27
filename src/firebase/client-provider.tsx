
'use client';
import { ReactNode, useState, useEffect, useContext, createContext } from 'react';
import { FirebaseProvider, useAuth } from './provider';
import { initializeFirebase } from '.';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';

// Create a new context for the user state
const UserContext = createContext<{
  user: ReturnType<typeof useAuthState>[0];
  loading: boolean;
  error: ReturnType<typeof useAuthState>[2];
  isAuthenticated: boolean;
}>({
  user: undefined,
  loading: true,
  error: undefined,
  isAuthenticated: false,
});

// Create a client-side hook to access the user state
export const useUser = () => useContext(UserContext);

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const { app } = initializeFirebase();
  const [auth, setAuth] = useState<Auth | null>(null);
  const [firestore, setFirestore] = useState<Firestore | null>(null);
  const [user, loading, error] = useAuthState(auth ?? undefined);

  useEffect(() => {
    if (app) {
      setAuth(getAuth(app));
      setFirestore(getFirestore(app));
    }
  }, [app]);
  
  const isAuthenticated = !!user && !!user.phoneNumber;

  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      <UserContext.Provider value={{ user, loading, error, isAuthenticated }}>
        {children}
      </UserContext.Provider>
    </FirebaseProvider>
  );
}

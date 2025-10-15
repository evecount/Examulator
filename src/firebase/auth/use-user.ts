'use client';

import { useAuthState } from 'react-firebase-hooks/auth';
import { useAuth } from '../provider';
import { doc, setDoc } from 'firebase/firestore';
import { useFirestore } from '../provider';
import { useEffect } from 'react';

export function useUser() {
  const auth = useAuth();
  const firestore = useFirestore();
  const [user, loading, error] = useAuthState(auth);

  useEffect(() => {
    if (user) {
      const userRef = doc(firestore, 'users', user.uid);
      setDoc(
        userRef,
        {
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        },
        { merge: true }
      );
    }
  }, [user, firestore]);

  return { user, loading, error };
}

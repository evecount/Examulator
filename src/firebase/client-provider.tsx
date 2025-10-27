'use client';
import { ReactNode } from 'react';
import { FirebaseProvider } from './provider';
import { initializeFirebase } from '.';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const { app } = initializeFirebase();
  return <FirebaseProvider app={app}>{children}</FirebaseProvider>;
}

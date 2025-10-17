'use client';

import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import {
  createContext,
  useContext,
  ReactNode,
  useMemo,
} from 'react';

export const FirebaseContext = createContext<{
  app: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
} | null>(null);

export const useFirebase = () => {
  return useContext(FirebaseContext);
};

export const useFirebaseApp = () => {
  return useFirebase()?.app;
};

export const useFirestore = () => {
  return useFirebase()?.firestore;
};

export const useAuth = () => {
  return useFirebase()?.auth;
};

export function FirebaseProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: { app: FirebaseApp; auth: Auth; firestore: Firestore };
}) {
  const memoizedValue = useMemo(() => value, [value]);
  return (
    <FirebaseContext.Provider value={memoizedValue}>
      {children}
    </FirebaseContext.Provider>
  );
}

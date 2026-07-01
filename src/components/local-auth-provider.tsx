'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getCurrentUser, signInUser, signOutUser, signUpUser, type LocalUser, type SignInPayload, type SignUpPayload } from '@/lib/auth-store';

interface LocalAuthContextValue {
  isAuthenticated: boolean;
  user: LocalUser | null;
  signIn: (payload: SignInPayload) => Promise<boolean>;
  signUp: (payload: SignUpPayload) => Promise<boolean>;
  signOut: () => void;
}

const LocalAuthContext = createContext<LocalAuthContextValue | undefined>(undefined);

export function LocalAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<LocalUser | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentUser = getCurrentUser(window.localStorage);
    setIsAuthenticated(Boolean(currentUser));
    setUser(currentUser ?? null);
  }, []);

  const signIn = async (payload: SignInPayload) => {
    if (typeof window === 'undefined') return false;
    const result = signInUser(payload, window.localStorage);
    if (result.ok) {
      setIsAuthenticated(true);
      setUser(result.user ?? null);
      return true;
    }

    setIsAuthenticated(false);
    setUser(null);
    return false;
  };

  const signUp = async (payload: SignUpPayload) => {
    if (typeof window === 'undefined') return false;
    const result = signUpUser(payload, window.localStorage);
    if (result.ok) {
      setIsAuthenticated(true);
      setUser(result.user ?? null);
      return true;
    }

    setIsAuthenticated(false);
    setUser(null);
    return false;
  };

  const signOut = () => {
    if (typeof window !== 'undefined') {
      signOutUser(window.localStorage);
    }
    setIsAuthenticated(false);
    setUser(null);
  };

  const value = useMemo(() => ({ isAuthenticated, user, signIn, signUp, signOut }), [isAuthenticated, user]);

  return <LocalAuthContext.Provider value={value}>{children}</LocalAuthContext.Provider>;
}

export function useLocalAuth() {
  const context = useContext(LocalAuthContext);
  if (!context) {
    throw new Error('useLocalAuth must be used within LocalAuthProvider');
  }
  return context;
}

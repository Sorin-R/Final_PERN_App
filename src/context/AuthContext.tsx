// This file handles AuthContext.tsx logic.
import { createContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { mockApi } from '../services/mockApi';
import type { AuthResult, User } from '../types';

export interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (name: string, email: string, password: string) => Promise<AuthResult>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // We read session once when app starts.
    const sessionUser = mockApi.getSessionUser();
    setUser(sessionUser);
    setIsLoading(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      async login(email: string, password: string): Promise<AuthResult> {
        const result = mockApi.login(email, password);

        if (!result.ok || !result.user) {
          return { ok: false, message: result.message ?? 'Login failed.' };
        }

        setUser(result.user);
        return { ok: true };
      },
      async register(name: string, email: string, password: string): Promise<AuthResult> {
        const result = mockApi.register(name, email, password);

        if (!result.ok || !result.user) {
          return { ok: false, message: result.message ?? 'Register failed.' };
        }

        setUser(result.user);
        return { ok: true };
      },
      logout(): void {
        mockApi.logout();
        setUser(null);
      }
    }),
    [isLoading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from 'react';
import type { AuthClient } from '@mfe/contract';
import { getAuthClient, type AuthClientOptions } from './index';

const AuthContext = createContext<AuthClient | null>(null);

export interface AuthProviderProps extends AuthClientOptions {
  children: ReactNode;
}

export function AuthProvider({ children, ...options }: AuthProviderProps) {
  const client = useMemo(() => getAuthClient(options), []);

  return <AuthContext.Provider value={client}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthClient {
  const client = useContext(AuthContext);
  if (!client) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return client;
}

export { createAuthClient, getAuthClient, parseCallbackTokens, createAuthFetch } from './index';
export type { AuthClientOptions } from './index';

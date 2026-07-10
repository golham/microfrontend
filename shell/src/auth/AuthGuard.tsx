import type { ReactNode } from 'react';
import { useAuth } from '@mfe/auth-client/react';
import { DevLoginPage } from './DevLoginPage';

const isDev = import.meta.env.DEV;

export function AuthGuard({
  children,
  ssoUrl,
}: {
  children: ReactNode;
  ssoUrl: string;
}) {
  const auth = useAuth();

  if (!auth.isAuthenticated()) {
    if (isDev) {
      return <DevLoginPage />;
    }

    window.location.href = ssoUrl;
    return null;
  }

  return <>{children}</>;
}

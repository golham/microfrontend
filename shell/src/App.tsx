import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@mfe/auth-client/react';
import { I18nProvider } from '@mfe/i18n/react';
import { ThemeProvider } from '@mfe/theme';
import { shellI18nResources } from './i18n/resources';
import { ShellLayout } from './layout/ShellLayout';
import { AuthCallback } from './auth/AuthCallback';
import { AuthGuard } from './auth/AuthGuard';
import { ShellBridgeProvider } from './bridge/ShellBridgeProvider';
import { HomePage } from './pages/HomePage';
import { remoteRouteElements } from './remotes/registry';
import { ShellMantineProvider } from './theme/ShellMantineProvider';

const SSO_URL = import.meta.env.VITE_SSO_URL ?? 'http://localhost:4000';
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';
const isDev = import.meta.env.DEV;

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider resources={shellI18nResources}>
        <ShellMantineProvider>
          <AuthProvider
            ssoRedirectUrl={isDev ? undefined : SSO_URL}
            onRefresh={
              isDev
                ? undefined
                : async (refreshToken) => {
                    const res = await fetch(`${API_URL}/auth/refresh`, {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ refresh_token: refreshToken }),
                    });
                    if (!res.ok) throw new Error('Refresh failed');
                    const data = await res.json();
                    return {
                      accessToken: data.access_token,
                      refreshToken: data.refresh_token,
                      expiresAt: Date.now() + data.expires_in * 1000,
                    };
                  }
            }
          >
            <BrowserRouter>
              <ShellBridgeProvider>
                <Routes>
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  <Route
                    path="/"
                    element={
                      <AuthGuard ssoUrl={SSO_URL}>
                        <ShellLayout />
                      </AuthGuard>
                    }
                  >
                    <Route index element={<HomePage />} />
                    {remoteRouteElements}
                  </Route>
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </ShellBridgeProvider>
            </BrowserRouter>
          </AuthProvider>
        </ShellMantineProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}

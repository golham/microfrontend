import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import type { AppGroup, Locale, ShellBridge, ShellEvent, ThemeMode } from '@mfe/contract';
import { useAuth } from '@mfe/auth-client/react';
import { useLocale } from '@mfe/i18n/react';
import { useTheme } from '@mfe/theme';
import { fetchGroupPermissions } from '../services/aclService';

const ShellBridgeContext = createContext<ShellBridge | null>(null);

export function ShellBridgeProvider({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const { theme } = useTheme();
  const { locale } = useLocale();
  const navigate = useNavigate();
  const [permissions, setPermissions] = useState<string[]>([]);
  const listeners = useMemo(() => new Map<ShellEvent, Set<(payload?: unknown) => void>>(), []);

  const on = useCallback(
    (event: ShellEvent, handler: (payload?: unknown) => void) => {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event)!.add(handler);
      return () => listeners.get(event)?.delete(handler);
    },
    [listeners],
  );

  const emit = useCallback(
    (event: ShellEvent, payload?: unknown) => {
      listeners.get(event)?.forEach((handler) => handler(payload));
    },
    [listeners],
  );

  useEffect(() => {
    const onTheme = (e: Event) => emit('theme-changed', (e as CustomEvent).detail);
    const onLocale = (e: Event) => emit('locale-changed', (e as CustomEvent).detail);
    window.addEventListener('app-theme-changed', onTheme);
    window.addEventListener('app-locale-changed', onLocale);
    return () => {
      window.removeEventListener('app-theme-changed', onTheme);
      window.removeEventListener('app-locale-changed', onLocale);
    };
  }, [emit]);

  const loadPermissions = useCallback(async (group: AppGroup) => {
    const perms = await fetchGroupPermissions(group);
    setPermissions(perms);
    emit('permissions-changed', perms);
    return perms;
  }, [emit]);

  const bridge = useMemo<ShellBridge>(
    () => ({
      getAuth: () => auth,
      getPermissions: () => permissions,
      getTheme: () => theme as ThemeMode,
      getLocale: () => locale as Locale,
      navigate: (path: string) => navigate(path),
      on,
      loadPermissions,
    }),
    [auth, permissions, theme, locale, navigate, on, loadPermissions],
  );

  return (
    <ShellBridgeContext.Provider value={bridge}>{children}</ShellBridgeContext.Provider>
  );
}

export function useShellBridge() {
  const ctx = useContext(ShellBridgeContext);
  if (!ctx) throw new Error('useShellBridge must be used within ShellBridgeProvider');
  return ctx;
}

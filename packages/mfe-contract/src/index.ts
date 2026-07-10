export type ThemeMode = 'light' | 'dark';
export type Locale = 'fa' | 'en';
export type AppGroup = 'customer' | 'reinsurance' | 'accounting';

export interface LocalizedLabel {
  en: string;
  fa: string;
}

export interface MenuRouteItem {
  path: string;
  label: LocalizedLabel;
  icon?: string; // Lucide icon name, e.g. "List", "IdCard"
  permission?: string;
}

export interface RemoteMenuConfig {
  group: AppGroup;
  appId: string;
  label: LocalizedLabel;
  icon: string; // Lucide icon name, e.g. "User", "List"
  basePath: string;
  routes: MenuRouteItem[];
}

export interface RemoteManifestEntry {
  name: string;
  url: string;
  group: AppGroup;
  appId: string;
}

export interface RemoteManifest {
  [remoteName: string]: string;
}

export interface AclSystem {
  id: string;
  group: AppGroup;
  label: LocalizedLabel;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  idToken?: string;
  tokenType?: string;
}

export interface AuthClient {
  getAccessToken(): string | null;
  getRefreshToken(): string | null;
  getExpiresAt(): number | null;
  isAuthenticated(): boolean;
  setTokens(tokens: AuthTokens): void;
  clearTokens(): void;
  onTokenExpired(callback: () => void): () => void;
  onTokensRefreshed(callback: (tokens: AuthTokens) => void): () => void;
}

export type ShellEvent = 'theme-changed' | 'locale-changed' | 'permissions-changed';

export interface ShellBridge {
  getAuth(): AuthClient;
  getPermissions(): string[];
  getTheme(): ThemeMode;
  getLocale(): Locale;
  navigate(path: string): void;
  loadPermissions(group: AppGroup): Promise<string[]>;
  on(event: ShellEvent, handler: (payload?: unknown) => void): () => void;
}

export const SHELL_BRIDGE_TOKEN = 'SHELL_BRIDGE';

export const AUTH_STORAGE_KEYS = {
  accessToken: 'auth_access_token',
  refreshToken: 'auth_refresh_token',
  expiresAt: 'auth_expires_at',
  idToken: 'auth_id_token',
  tokenType: 'auth_token_type',
} as const;

export const THEME_STORAGE_KEY = 'app_theme';
export const LOCALE_STORAGE_KEY = 'app_locale';

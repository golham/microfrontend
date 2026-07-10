import {
  AUTH_STORAGE_KEYS,
  type AuthClient,
  type AuthTokens,
} from '@mfe/contract';

const REFRESH_BUFFER_MS = 60_000;

export interface AuthClientOptions {
  ssoRedirectUrl?: string;
  onRefresh?: (refreshToken: string) => Promise<AuthTokens>;
}

export function createAuthClient(options: AuthClientOptions = {}): AuthClient {
  const expiredCallbacks = new Set<() => void>();
  const refreshedCallbacks = new Set<(tokens: AuthTokens) => void>();
  let refreshTimer: ReturnType<typeof setTimeout> | null = null;

  function readTokens(): AuthTokens | null {
    const accessToken = localStorage.getItem(AUTH_STORAGE_KEYS.accessToken);
    const refreshToken = localStorage.getItem(AUTH_STORAGE_KEYS.refreshToken);
    const expiresAtRaw = localStorage.getItem(AUTH_STORAGE_KEYS.expiresAt);

    if (!accessToken || !refreshToken || !expiresAtRaw) {
      return null;
    }

    return {
      accessToken,
      refreshToken,
      expiresAt: Number(expiresAtRaw),
      idToken: localStorage.getItem(AUTH_STORAGE_KEYS.idToken) ?? undefined,
      tokenType: localStorage.getItem(AUTH_STORAGE_KEYS.tokenType) ?? 'Bearer',
    };
  }

  function scheduleRefresh(tokens: AuthTokens) {
    if (refreshTimer) {
      clearTimeout(refreshTimer);
    }

    const delay = tokens.expiresAt - Date.now() - REFRESH_BUFFER_MS;
    if (delay <= 0) {
      void handleExpiry();
      return;
    }

    refreshTimer = setTimeout(() => {
      void attemptRefresh(tokens.refreshToken);
    }, delay);
  }

  async function attemptRefresh(refreshToken: string) {
    if (!options.onRefresh) {
      void handleExpiry();
      return;
    }

    try {
      const newTokens = await options.onRefresh(refreshToken);
      setTokens(newTokens);
      refreshedCallbacks.forEach((cb) => cb(newTokens));
    } catch {
      void handleExpiry();
    }
  }

  function handleExpiry() {
    clearTokens();
    expiredCallbacks.forEach((cb) => cb());
    if (options.ssoRedirectUrl) {
      window.location.href = options.ssoRedirectUrl;
    }
  }

  function setTokens(tokens: AuthTokens) {
    localStorage.setItem(AUTH_STORAGE_KEYS.accessToken, tokens.accessToken);
    localStorage.setItem(AUTH_STORAGE_KEYS.refreshToken, tokens.refreshToken);
    localStorage.setItem(AUTH_STORAGE_KEYS.expiresAt, String(tokens.expiresAt));
    if (tokens.idToken) {
      localStorage.setItem(AUTH_STORAGE_KEYS.idToken, tokens.idToken);
    }
    if (tokens.tokenType) {
      localStorage.setItem(AUTH_STORAGE_KEYS.tokenType, tokens.tokenType);
    }
    scheduleRefresh(tokens);
  }

  function clearTokens() {
    Object.values(AUTH_STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = null;
    }
  }

  const existing = readTokens();
  if (existing) {
    scheduleRefresh(existing);
  }

  return {
    getAccessToken: () => readTokens()?.accessToken ?? null,
    getRefreshToken: () => readTokens()?.refreshToken ?? null,
    getExpiresAt: () => readTokens()?.expiresAt ?? null,
    isAuthenticated: () => {
      const tokens = readTokens();
      return Boolean(tokens && tokens.expiresAt > Date.now());
    },
    setTokens,
    clearTokens,
    onTokenExpired: (callback) => {
      expiredCallbacks.add(callback);
      return () => expiredCallbacks.delete(callback);
    },
    onTokensRefreshed: (callback) => {
      refreshedCallbacks.add(callback);
      return () => refreshedCallbacks.delete(callback);
    },
  };
}

let singleton: AuthClient | null = null;

export function getAuthClient(options?: AuthClientOptions): AuthClient {
  if (!singleton) {
    singleton = createAuthClient(options);
  }
  return singleton;
}

export function resetAuthClient(): void {
  singleton = null;
}

export function parseCallbackTokens(search: string): AuthTokens | null {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  const expiresIn = params.get('expires_in');

  if (!accessToken || !refreshToken || !expiresIn) {
    return null;
  }

  return {
    accessToken,
    refreshToken,
    expiresAt: Date.now() + Number(expiresIn) * 1000,
    idToken: params.get('id_token') ?? undefined,
    tokenType: params.get('token_type') ?? 'Bearer',
  };
}

export function createAuthFetch(authClient: AuthClient): typeof fetch {
  return async (input, init = {}) => {
    const token = authClient.getAccessToken();
    const headers = new Headers(init.headers);
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return fetch(input, { ...init, headers });
  };
}

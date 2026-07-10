import type { ShellBridge } from '@mfe/contract';
import { createAuthFetch } from '@mfe/auth-client';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

let cessionFetch: typeof fetch = fetch;

export function setupCessionApi(shellBridge: ShellBridge) {
  cessionFetch = createAuthFetch(shellBridge.getAuth());

  const baseFetch = cessionFetch;
  cessionFetch = async (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set('X-Correlation-Id', crypto.randomUUID());
    headers.set('X-App-Id', 'cession');
    return baseFetch(input, { ...init, headers });
  };
}

export async function cessionApi<T>(path: string): Promise<T> {
  const res = await cessionFetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

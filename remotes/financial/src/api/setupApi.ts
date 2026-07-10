import type { ShellBridge } from '@mfe/contract';
import { createAuthFetch } from '@mfe/auth-client';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

let financialFetch: typeof fetch = fetch;

export function setupFinancialApi(shellBridge: ShellBridge) {
  financialFetch = createAuthFetch(shellBridge.getAuth());

  const baseFetch = financialFetch;
  financialFetch = async (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set('X-Correlation-Id', crypto.randomUUID());
    headers.set('X-App-Id', 'financial');
    return baseFetch(input, { ...init, headers });
  };
}

export async function financialApi<T>(path: string): Promise<T> {
  const res = await financialFetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

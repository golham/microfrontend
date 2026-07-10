import type { ShellBridge } from '@mfe/contract';
import { createAuthFetch } from '@mfe/auth-client';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

let customerFetch: typeof fetch = fetch;

export function setupCustomerApi(shellBridge: ShellBridge) {
  customerFetch = createAuthFetch(shellBridge.getAuth());

  // App-specific interceptor: add correlation ID
  const baseFetch = customerFetch;
  customerFetch = async (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set('X-Correlation-Id', crypto.randomUUID());
    headers.set('X-App-Id', 'customer');
    return baseFetch(input, { ...init, headers });
  };
}

export async function customerApi<T>(path: string): Promise<T> {
  const res = await customerFetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

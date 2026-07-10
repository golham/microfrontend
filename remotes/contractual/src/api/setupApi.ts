import type { ShellBridge } from '@mfe/contract';
import { createAuthFetch } from '@mfe/auth-client';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

let contractualFetch: typeof fetch = fetch;

export function setupContractualApi(shellBridge: ShellBridge) {
  contractualFetch = createAuthFetch(shellBridge.getAuth());

  const baseFetch = contractualFetch;
  contractualFetch = async (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set('X-Correlation-Id', crypto.randomUUID());
    headers.set('X-App-Id', 'contractual');
    return baseFetch(input, { ...init, headers });
  };
}

export async function contractualApi<T>(path: string): Promise<T> {
  const res = await contractualFetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

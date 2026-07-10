import type { ShellBridge } from '@mfe/contract';
import { createAuthFetch } from '@mfe/auth-client';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

let insuranceCompanyFetch: typeof fetch = fetch;

export function setupInsuranceCompanyApi(shellBridge: ShellBridge) {
  insuranceCompanyFetch = createAuthFetch(shellBridge.getAuth());

  const baseFetch = insuranceCompanyFetch;
  insuranceCompanyFetch = async (input, init) => {
    const headers = new Headers(init?.headers);
    headers.set('X-Correlation-Id', crypto.randomUUID());
    headers.set('X-App-Id', 'insurance-company-basic-info');
    return baseFetch(input, { ...init, headers });
  };
}

export async function insuranceCompanyApi<T>(path: string): Promise<T> {
  const res = await insuranceCompanyFetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json() as Promise<T>;
}

import type { AclSystem, AppGroup } from '@mfe/contract';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

const MOCK_SYSTEMS: AclSystem[] = [
  { id: 'customer', group: 'customer', label: { en: 'Customer', fa: 'مشتریان' } },
  { id: 'reinsurance', group: 'reinsurance', label: { en: 'Reinsurance', fa: 'بیمه اتکایی' } },
  { id: 'accounting', group: 'accounting', label: { en: 'Accounting', fa: 'حسابداری' } },
];

const MOCK_PERMISSIONS: Record<AppGroup, string[]> = {
  customer: [
    'customer.read',
    'customer.profile.read',
    'customer.profile.write',
    'customer.insurance-company.read',
  ],
  reinsurance: [
    'reinsurance.facultative.read',
    'reinsurance.cession.read',
    'reinsurance.contractual.read',
  ],
  accounting: [
    'accounting.read',
    'accounting.invoice.read',
    'accounting.financial.read',
    'accounting.treasury.read',
  ],
};

const CACHE_TTL_MS = 5 * 60 * 1000;

interface PermissionCache {
  permissions: string[];
  fetchedAt: number;
}

const memoryCache = new Map<AppGroup, PermissionCache>();

function getAuthHeader(): HeadersInit {
  const token = localStorage.getItem('auth_access_token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchAccessibleSystems(): Promise<AclSystem[]> {
  try {
    const res = await fetch(`${API_URL}/acl/systems`, { headers: getAuthHeader() });
    if (!res.ok) return MOCK_SYSTEMS;
    return (await res.json()) as AclSystem[];
  } catch {
    return MOCK_SYSTEMS;
  }
}

export async function fetchGroupPermissions(group: AppGroup): Promise<string[]> {
  const cached = memoryCache.get(group);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.permissions;
  }

  const sessionKey = `acl_${group}`;
  const sessionCached = sessionStorage.getItem(sessionKey);
  if (sessionCached) {
    const parsed = JSON.parse(sessionCached) as PermissionCache;
    if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS) {
      memoryCache.set(group, parsed);
      return parsed.permissions;
    }
  }

  try {
    const res = await fetch(`${API_URL}/acl/permissions?system=${group}`, {
      headers: getAuthHeader(),
    });
    if (!res.ok) throw new Error('ACL fetch failed');
    const permissions = (await res.json()) as string[];
    const entry = { permissions, fetchedAt: Date.now() };
    memoryCache.set(group, entry);
    sessionStorage.setItem(sessionKey, JSON.stringify(entry));
    return permissions;
  } catch {
    const permissions = MOCK_PERMISSIONS[group] ?? [];
    const entry = { permissions, fetchedAt: Date.now() };
    memoryCache.set(group, entry);
    return permissions;
  }
}

export function hasPermission(permissions: string[], required: string): boolean {
  return permissions.includes(required) || permissions.includes('*');
}

import type { ShellBridge } from '@mfe/contract';
import { tFacultative } from './i18n/resources';

/**
 * MF mount bridge for the React shell.
 * Bootstraps the facultative UI with ACL checks from shellBridge.
 * Full Angular component tree runs via `ng serve` for standalone dev;
 * production integrates via this mount + @angular/elements (see src/app).
 */
export default function mount(element: HTMLElement, shellBridge: ShellBridge): () => void {
  const permissions = shellBridge.getPermissions();
  const canRead =
    permissions.includes('reinsurance.facultative.read') || permissions.includes('*');
  const locale = shellBridge.getLocale();

  element.innerHTML = canRead
    ? `<section style="padding:1rem">
        <h1 style="font-size:1.25rem;font-weight:600;margin-bottom:0.5rem">${tFacultative(locale, 'policiesTitle')}</h1>
        <p style="color:#64748b">${tFacultative(locale, 'policiesDescription')}</p>
        <p style="margin-top:0.5rem;font-size:0.875rem">${tFacultative(locale, 'localeLabel')}: ${locale} | ${tFacultative(locale, 'themeLabel')}: ${shellBridge.getTheme()}</p>
      </section>`
    : `<p style="padding:1rem;color:#dc2626">${tFacultative(locale, 'accessDenied')}</p>`;

  return () => {
    element.innerHTML = '';
  };
}

import type { ShellBridge } from '@mfe/contract';
/**
 * MF mount bridge for the React shell.
 * Bootstraps the facultative UI with ACL checks from shellBridge.
 * Full Angular component tree runs via `ng serve` for standalone dev;
 * production integrates via this mount + @angular/elements (see src/app).
 */
export default function mount(element: HTMLElement, shellBridge: ShellBridge): () => void;

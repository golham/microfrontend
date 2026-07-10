import { useEffect, useRef } from 'react';
import type { ShellBridge } from '@mfe/contract';
import { i18n } from '@mfe/i18n';
import { useShellBridge } from '../bridge/ShellBridgeProvider';
import { SHELL_I18N_NAMESPACE } from '../i18n/resources';
import type { RemoteDefinition } from './remoteDefinitions';

declare global {
  interface Window {
    __MFE_MOUNT_ANGULAR__?: (
      el: HTMLElement,
      remoteName: string,
      shellBridge: ShellBridge,
    ) => () => void;
  }
}

export function AngularRemoteHost({ remote }: { remote: RemoteDefinition }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const bridge = useShellBridge();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let cleanup: (() => void) | undefined;

    remote
      .loadApp()
      .then((mod) => {
        const mountFn = mod.default as unknown as (
          element: HTMLElement,
          shellBridge: ShellBridge,
        ) => () => void;

        if (typeof mountFn === 'function') {
          cleanup = mountFn(el, bridge);
        } else if (window.__MFE_MOUNT_ANGULAR__) {
          cleanup = window.__MFE_MOUNT_ANGULAR__(el, remote.name, bridge);
        }
      })
      .catch(() => {
        el.innerHTML = `<p class="p-4 text-red-500">${i18n.t(`${SHELL_I18N_NAMESPACE}:remoteLoadFailed`, { name: remote.name })}</p>`;
      });

    return () => cleanup?.();
  }, [remote, bridge]);

  return <div ref={containerRef} className="angular-remote-host" />;
}

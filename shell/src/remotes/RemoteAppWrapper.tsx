import { lazy, Suspense, type ComponentType } from 'react';
import type { ShellBridge } from '@mfe/contract';
import { useShellBridge } from '../bridge/ShellBridgeProvider';
import { RemoteLoading } from './RemoteLoading';
import type { RemoteDefinition } from './remoteDefinitions';

export function RemoteAppWrapper({
  remote,
}: {
  remote: RemoteDefinition;
}) {
  const bridge = useShellBridge();
  const LazyApp = lazy(remote.loadApp as () => Promise<{ default: ComponentType<{ shellBridge: ShellBridge }> }>);

  return (
    <Suspense fallback={<RemoteLoading />}>
      <LazyApp shellBridge={bridge} />
    </Suspense>
  );
}

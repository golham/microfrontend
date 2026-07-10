import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { ShellBridge } from '@mfe/contract';

export function PermissionGuard({
  shellBridge,
  permission,
  children,
}: {
  shellBridge: ShellBridge;
  permission: string;
  children: ReactNode;
}) {
  const permissions = shellBridge.getPermissions();
  const allowed = permissions.includes(permission) || permissions.includes('*');

  if (!allowed) {
    return <Navigate to="access-denied" replace />;
  }

  return <>{children}</>;
}

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SHELL_BRIDGE } from '../tokens';

export function permissionGuard(permission: string): CanActivateFn {
  return () => {
    const bridge = inject(SHELL_BRIDGE);
    const router = inject(Router);
    const permissions = bridge.getPermissions();
    const allowed = permissions.includes(permission) || permissions.includes('*');
    if (!allowed) {
      return router.createUrlTree(['/access-denied']);
    }
    return true;
  };
}

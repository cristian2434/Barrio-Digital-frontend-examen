import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { RoleService } from '../services/role.service';

/**
 * Uso: { path: 'reports', canActivate: [MsalGuard, roleGuard(['Admin'])], ... }
 * Se combina con MsalGuard (autenticación) — este guard solo valida autorización por rol.
 */
export function roleGuard(allowedRoles: string[]): CanActivateFn {
  return () => {
    const roleService = inject(RoleService);
    const router = inject(Router);

    if (roleService.hasAnyRole(allowedRoles)) {
      return true;
    }

    router.navigate(['/dashboard']);
    return false;
  };
}

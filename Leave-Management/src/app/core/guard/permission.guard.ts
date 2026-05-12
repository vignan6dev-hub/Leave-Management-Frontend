import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { PermissionService } from '../services/permission.service';

export const permissionGuard = (permission: string): CanActivateFn => {
  return (route, state) => {
    const router = inject(Router);
    const service = inject(PermissionService);
    if (service.can(permission)) {
      return true;
    }
    router.navigate(['/login']);
    return false;
  };
};

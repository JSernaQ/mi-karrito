import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = async () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  try {
    const { data } = await authService.getSession();

    if (data.session) {
      return true;
    }

    return router.createUrlTree(['/auth/login']);
  } catch {
    return router.createUrlTree(['/auth/login']);
  }
};

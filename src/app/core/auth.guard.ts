import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { BillsService } from '../servicebills';


export const authGuard: CanActivateFn = () => {
  const billsService = inject(BillsService);
  const router = inject(Router);

  if (billsService.isAuthenticated()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};

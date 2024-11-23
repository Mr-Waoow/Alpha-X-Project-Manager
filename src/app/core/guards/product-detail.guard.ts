import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
export const productDetailGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const id = +route.params['id'];
  if (isNaN(id) || id < 1) {
    router.navigate(['/products/list']);
    alert('Invalid product Id');
    router.navigate(['/products/list']);
    return false;
  }
  return true;
};

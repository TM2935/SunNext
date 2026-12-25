import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { JwtService } from '../services/jwt.service';

export const loginGuard: CanActivateFn = (_route, state) =>
  inject(JwtService).isValid() ||
  inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });

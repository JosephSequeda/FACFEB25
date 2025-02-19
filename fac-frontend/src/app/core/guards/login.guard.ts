import { Injectable } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';


@Injectable({ providedIn: 'root' })
class LoginService {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {

    // Comprueba si el usuario está autenticado
    if (this.authService.isLoggedIn()) {

      // Si el usuario ya está autenticado y trata de acceder al inicio de sesión, redirígelo al dashboard
      if (state.url === '/login/sign-in') {
        return this.router.parseUrl('/dashboard');
      }
      // Aquí se puede agregar más lógica si es necesario
    }

    return true;
  }
}


export const loginGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return inject(LoginService).canActivate(route, state);
};


import { Injectable } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';


@Injectable({ providedIn: 'root' })
class PermissionsService {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree {
    // Comprueba si el usuario está autenticado
    if (!this.authService.isLoggedIn()) {
      // Aquí podrías redirigir al usuario al inicio de sesión o devolver un UrlTree al inicio de sesión
      return this.router.parseUrl('/login/sign-in');
    }

    const permissions = this.authService.userPermissions.value; // Obtiene los permisos almacenados en authService
    const requiredPermission = route.data['permission'];
  
    if (requiredPermission && !permissions?.includes(requiredPermission)) {
      return this.router.parseUrl('/access-denied');
    }
  
    return true;

    }
  
}


export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  return inject(PermissionsService).canActivate(route, state);
};


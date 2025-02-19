import { Injectable } from '@angular/core';
import { 
  HttpEvent, HttpRequest, HttpHandler, 
  HttpInterceptor, HttpErrorResponse 
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private router: Router, private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
      const token = localStorage.getItem('token');

      if (token) {
          if (this.authService.isTokenExpired(token)) {
              localStorage.removeItem('token');
              this.router.navigate(['/login/sign-in'], { state: { reason: 'tokenExpired' } });
              return throwError(() => new Error('El token ha expirado'));
          }

          const cloned = req.clone({
              headers: req.headers.set("Authorization", "Bearer " + token)
          });

          return next.handle(cloned).pipe(
              catchError((error: HttpErrorResponse) => {
                  if (error.status === 401) {
                      localStorage.removeItem('token');
                      this.router.navigate(['/login/sign-in'], { state: { reason: 'tokenExpired' } });                      
                  }
                  // Usa 'error' en lugar de 'err'
                  return throwError(() => error);
              })
          );
      } else {
          return next.handle(req);
      }
  }
}

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { environment } from 'src/app/environments/environment';
import jwt_decode from 'jwt-decode';
import { catchError } from 'rxjs/operators';
import { UserModel } from 'src/app/shared/models/user.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiBaseUrl = environment.apiUrl;
  private readonly endpoint = '/auth';
  
  public userRole: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);  
  public userPermissions: BehaviorSubject<string[] | null> = new BehaviorSubject<string[] | null>(null);
  

  constructor(private http: ApiService) { 

    const storedPermissions = localStorage.getItem('permissions');
    if (storedPermissions) {
      this.userPermissions.next(JSON.parse(storedPermissions));
    }

  }

  private init(): void {
    if (this.isLoggedIn()) {
        this.getPermissions().subscribe();
    }
}

  login(email: string, password: string): Observable<any> {
    const body = { email, password };    
    return this.http.post(`${this.endpoint}/login`, body).pipe(
        tap((res: any) => {
            if (res && res.token) {
                localStorage.setItem('token', res.token);               
                if (res.user && res.user.role) {
                  this.userRole.next(res.user.role.name); // Actualiza el rol del usuario
                  this.userPermissions.next(res.user.role.permissions); // Actualiza los permisos del usuario
                  localStorage.setItem('permissions', JSON.stringify(res.user.role.permissions)); // Almacena permisos en localStorage
                }
            }
        })
    );
  }


  signUp(user: Partial<UserModel>) {
    const body = user;

    return this.http.post(`/${this.endpoint}/register`, body);
  }


  getPermissions(): Observable<string[]> {
    return this.http.get(`${this.apiBaseUrl}/${this.endpoint}/getRole`).pipe(
      map((res: any) => res.user.role.permissions || []),
      tap(permissions => this.userPermissions.next(permissions))
    );
  }



  hasPermission(permission: string): boolean {
    const currentPermissions = this.userPermissions.value;
    return currentPermissions ? currentPermissions.includes(permission) : false;
  }



  //SIN TOKEN NO HAY ACCESO
  getAuthToken(): Observable<boolean>{
    return of(true);
  }

  isTokenExpired(token: string): boolean {
    try {
        const decoded: any = jwt_decode(token);
        if (decoded.exp === undefined) return false;
        const date = new Date(0);
        date.setUTCSeconds(decoded.exp);
        return date.valueOf() < new Date().valueOf();
    } catch (err) {
        return false;
    }
  }

  getUserRole(): Observable<any> {
    return this.http.get(`/${this.endpoint}/getRole`).pipe(
      catchError(error => {
        console.error('Error obteniendo el rol del usuario:', error);
        return of(null);
      })
    );
  }

  getUserByToken(): Observable<Partial<UserModel>> {
    const token = localStorage.getItem('token');    
    if (token) {
      return this.http.get<Partial<UserModel>>(`${this.endpoint}/getRole`, null, true)
        .pipe(
          catchError(error => {
            console.error('Error obteniendo el rol del usuario:', error);
            return of(null);  // Devuelve un valor nulo como señal de error
          })
        );
    } else {
      return of(null); // Devuelve un observable que emite `null` si no hay token.
    }
  }
  


  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    
    // Si no hay token, devuelve false
    if (!token) return false;
  
    try {
      const decodedToken: any = jwt_decode(token);
      
      if (decodedToken.exp && decodedToken.exp < Date.now() / 1000) {
        // Si el token ha expirado, borra el token y devuelve false
        localStorage.removeItem('token');
        return false;
      }
  
      // Si el token es válido y no ha expirado, devuelve true
      return true;
    } catch (err) {
      // Si hay algún error al decodificar el token, borra el token y devuelve false
      localStorage.removeItem('token');
      localStorage.removeItem('permissions');
      return false;
    }
  }
  
  loadPermissions(): string[] 
  {
    return JSON.parse(localStorage.getItem('permissions') || '[]');
  }



  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('permissions');
  }

//  getUserId(): Observable<string> {
    //return this.http.get<any>(`${this.endpoint}/getRole`).pipe(
//      map(response => response.user._id)
    //);
//  }

  getUserId(): Observable<string> {
    return this.http.get<any>(`${this.endpoint}/getRole`).pipe(
      map(response => {
        if (response && response.user && typeof response.user._id === 'string') {
          return response.user._id;
        }
        throw new Error('ID no encontrado o no es de tipo string');
      })
    );
}

getUserRol(): Observable<string> {
  return this.http.get<any>(`${this.endpoint}/getRole`).pipe(
    map(response => {
      if (response && response.user && typeof response.user._id === 'string') {
        return response.user.role.name;
      }
      throw new Error('ID no encontrado o no es de tipo string');
    })
  );
}


}


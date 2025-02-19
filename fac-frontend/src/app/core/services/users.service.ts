import {Injectable} from '@angular/core';
import {ApiService} from './api.service';
import {HttpResponse} from '@angular/common/http';
import {UserModel} from 'src/app/shared/models/user.model';
import {RoleModel} from 'src/app/shared/models/role.model';
import {map} from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
 
export class UsersService {

    private readonly endpoint = '/user';

    

    constructor(
        private http: ApiService,
    ) {
    }

    getAllInvestigators() {
        return this.http.get<RoleModel[]>(`${this.endpoint}/getInvestigators`, null, true)
        .pipe(
            map((res: any) => {
              return res['users'] || null;
            }),
          );  
      }


      actualizarPerfil(userId: string, user: Partial<UserModel>, formData: FormData): Observable<any> {
        return this.http.actualizar_imagen(`${this.endpoint}/${userId}/profile`, formData);
      }
          
    getAllCommanders() {
        return this.http.get<any>(`${this.endpoint}/getCommanders`, {observe: 'response'})
          .pipe(
            map((res: HttpResponse<any>) => {
              return res.body?.users || null;
            }),
          );
    }

    getUserCorreo(email:any){
        return this.http.get<any>(`${this.endpoint}/Correo/${email}`, { observe: 'body' })
          .pipe(
            map((res: any) => {
              return res['user'] || null;
            }),
          );
    }
      
    

    add(user: Partial<UserModel>) {
        return this.http.post<{ user: UserModel }>(`${this.endpoint}`, user)
            .pipe(
                map(({ user }) => user || null)
            );
    }

    getById(userId: string) {
        return this.http.get(`${this.endpoint}/${userId}`, null, true)
            .pipe(
                map((res: any) => {
                    return res['user'] || null;
                }),
            );
    }

    getAll() {
        return this.http.get(`${this.endpoint}`, null, true)
            .pipe(
                map((res: any) => {
                    return res['users'] || null;
                }),
            );
    }

    getAllFilterUnidad() {
        return this.http.get(`${this.endpoint}/getAllFilterUnidad`, null, true)
            .pipe(
                map((res: any) => {
                    return res['users'] || null;
                }),
            );
    }

    update(userId: string, user: Partial<UserModel>) {
        return this.http.patch<{ user: UserModel }>(`${this.endpoint}/${userId}`, user)
            .pipe(
                map(({ user }) => user || null)
            );
    }
    

    delete(userId: string) {
        return this.http.delete<{ user: UserModel }>(`${this.endpoint}/${userId}`)
            .pipe(
                map(response => (response as { user: UserModel }).user || null)
            );
    }
    

    activeOrDeactivateUser(userId: string, newStatus: boolean) {
        return this.http.patch<{ user: UserModel }>(`${this.endpoint}/${userId}`, {'isActive': newStatus})
            .pipe(
                map(({ user }) => user || null)
            );
    }
    
    
}

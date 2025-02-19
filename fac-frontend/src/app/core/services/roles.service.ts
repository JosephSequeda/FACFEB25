import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpResponse } from '@angular/common/http';
import { Observable} from 'rxjs';
import { map } from 'rxjs/operators';

import { Role } from 'src/app/shared/models/role.model';
import { RoleModel } from 'src/app/shared/models/role.model';

@Injectable({
  providedIn: 'root'
})
export class RolesService {  
  private endpoint = '/role';

  constructor(private http: ApiService,) { }
  
  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.endpoint}`);
  }

  getRoleById(id: string): Observable<Role> {
    return this.http.get<Role>(`${this.endpoint}/${id}`);
  }

  createRole(role: Role): Observable<Role> {
    return this.http.post<Role>(`${this.endpoint}`, role);
  }

  updateRole(id: string, role: Role): Observable<Role> {
    return this.http.patch<Role>(`${this.endpoint}/${id}`, role);
  }

  delete(roleId: string) {
    return this.http.delete(`${this.endpoint}/${roleId}`, null, true)
      .pipe(
        map((res: HttpResponse<RoleModel[]>) => {
          return res['role'] || null;
        }),
      );
  }

  getDefaultRole() {
    return this.http.get<any>(`${this.endpoint}/getDefaultRole`)
      .pipe(
        map((res: any) => res.role || null),
      );
}

  getAll() {
    return this.http.get(`${this.endpoint}`, null, true)
      .pipe(
        map((res: HttpResponse<RoleModel[]>) => {
          return res['roles'] || null;
        }),
      );
  }


}

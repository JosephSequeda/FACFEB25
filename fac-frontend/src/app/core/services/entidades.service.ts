import {Injectable} from '@angular/core';
import {ApiService} from './api.service';
import {map} from 'rxjs/operators';
import {Observable} from 'rxjs';
import { Entidad } from './saveStateService/StateInterface';

@Injectable({
  providedIn: 'root'
})
export class EntidadService {

private readonly endpoint = '/entidad';

constructor(
    private http: ApiService,
) { }


public getEntidad(): Observable<any> {
    return this.http.get(`${this.endpoint}`, null, true)
        .pipe(map((res: any) => res || null));
  }

  public updateEntidad(entidad:Entidad): Observable<any> {
    return this.http.patch(`${this.endpoint}`,entidad,null, true)
    .pipe(
      map((res: any) => {
          return res || null;
      }),
  );
  }  

}
import { Injectable } from '@angular/core';
import {ApiService} from './api.service';
import { Observable } from 'rxjs';
import { FirmaInt } from 'src/app/shared/interfaces/firma.interface';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
  })
  export class FirmasService {

    private readonly endpoint = '/firma';

    constructor(private http: ApiService) {}


    public getFirma(userId: string): Observable<FirmaInt[]> {
      return this.http.get<{Firmas:FirmaInt[]}>(`${this.endpoint}/${userId}`, null, true)          
          .pipe(
            map(respuesta => respuesta.Firmas));
    }

    public getFirma2(userId: string): Observable<any> {
      return this.http.get(`${this.endpoint}/${userId}`, null, true)
          .pipe(map((res: any) => res || null));
    }
    
  }


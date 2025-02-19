import { Injectable } from '@angular/core';
import {ApiService} from './api.service';
import { Observable } from 'rxjs';
import { Proyecto } from 'src/app/shared/interfaces/proyecto.interface';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
  })
  export class ProyectoService {

    private readonly endpoint = '/Project';

    constructor(private http: ApiService) {}
    
    obtenerProyectos(): Observable<Proyecto[]> {
      return this.http.get<{ Proyectos: Proyecto[] }>(`${this.endpoint}`).pipe(
        map(respuesta => respuesta.Proyectos)
      );
    }
    
    public getById(ProjectId: string): Observable<any> {
      return this.http.get(`${this.endpoint}/${ProjectId}`, null, true)
          .pipe(
              map((res: any) => {
                  return res || null;
              }),
          );
  }    


  }


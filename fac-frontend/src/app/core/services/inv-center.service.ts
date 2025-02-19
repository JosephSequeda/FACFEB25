import { Injectable } from '@angular/core';
import {ApiService} from './api.service';
import {map} from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class InvCenterService {

  private readonly endpoint = '/inv-center';

  constructor(
      private http: ApiService,
  ) { }

  getAll() {
    return this.http.get(`${this.endpoint}`, null, true);
  }

  crearCentro(name: string, jefe : any) {
    return this.http.post(`${this.endpoint}`, {name, jefe}, true);
  }

  removeCenter(id: string) {
    return this.http.delete(`${this.endpoint}`, {body: {id}}, true);
  }

  editarCentro(name: string, jefe: any, id: any) {
    return this.http.post(`${this.endpoint}/${id}`, {name, jefe}, true);
  }
}

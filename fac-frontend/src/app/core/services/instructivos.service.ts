import { Injectable } from '@angular/core';
import { ApiService } from './api.service';


@Injectable({
  providedIn: 'root'
})
export class InstructivosService {

  private readonly endpoint = '/instructivos';

  constructor(
    private http: ApiService) {
  }
  uploadFile(formData:any) {
    return this.http.postForFile(`${this.endpoint}`, formData)
  }
  getall() {
    return this.http.get(`${this.endpoint}`, null, true);
  }

  getall13(data:any) {
    return this.http.get(`${this.endpoint}/Pag/${data}`, null, true);
  }

  getCount(){
    return this.http.get(`${this.endpoint}/Paginas`, null, true);
  }
  updatefile(id:any, data:any) {
    return this.http.patch(`${this.endpoint}/${id}`, data, null, true);
  }
}

import {Injectable} from '@angular/core';
import {ApiService} from './api.service';

@Injectable({
    providedIn: 'root'
})
export class TablaHonoraiosService {
    private readonly endpoint = '/Honorario';

    constructor(private http: ApiService) {
    }

    agregar(data: any) {
        return this.http.post(`${this.endpoint}`, data);
    }

    validador(data: any) {
        return this.http.get(`${this.endpoint}/conteo/${data}`, null, true);
    }

    getall() {
        return this.http.get(`${this.endpoint}`, null, true);
    }

    delete(data: any) {
        return this.http.delete(`${this.endpoint}/${data}`, null, true);
    }

    update(id: any, data: any) {
        return this.http.patch(`${this.endpoint}/${id}`, data, null, true);
    }
}

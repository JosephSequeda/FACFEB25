import {Injectable} from '@angular/core';
import {map} from 'rxjs/operators';
import {Observable} from 'rxjs';
import {ApiService} from './api.service';
import {Proyect} from 'src/app/shared/models/project.model';


@Injectable({
    providedIn: 'root'
})
export class ProjectService {

    private readonly endpoint = '/Project';
    private readonly endpointRubro = '/ProjectRubro';

    constructor(
        private http: ApiService,
    ) {
    }

    public getIdConv(groupCategoryId: string): Observable<any> {
        return this.http.get(`${this.endpoint}/getIdConv/${groupCategoryId}`, null, true)
            .pipe(
                map((res: any) => {
                    return res || null;
                }),
            );
    }

    public add(Project: Partial<Proyect>): Observable<any> {
        return this.http.post(`${this.endpoint}`, Project)
            .pipe(
                map((res: any) => {
                    return res || null;
                }),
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

    public getAll(): Observable<{ Proyectos: Proyect[] }> {
        return this.http.get(`${this.endpoint}`, null, true)
            .pipe(
                map((res: any) => {
                    return res || null;
                }),
            );
    }

    public update(ProjectId: string, Project: Partial<Proyect>): Observable<any> {
        return this.http.patch(`${this.endpoint}/${ProjectId}`, Project, null, true)
            .pipe(
                map((res: any) => {
                    return res || null;
                }),
            );
    }

    public updateRubro(ProjectId:any, id:any, rubro:any, factura:any): Observable<any> {
        const formData = new FormData();
        formData.append('ProjectId', ProjectId);
        formData.append('file', factura);
        formData.append('rubro', rubro);
        formData.append('idRubro', id);
        return this.http.postFirma(`${this.endpointRubro}/${ProjectId}`, formData);
    }

    public patchRubro(ProjectId:any, id:any, rubro:any, factura:any, consecutivorubro:any): Observable<any>{
        const formData = new FormData();
        formData.append('ProjectId', ProjectId);
        formData.append('file', factura);
        formData.append('rubro', rubro);
        formData.append('idRubro', id);
        formData.append('consecutivo', consecutivorubro);
        //console.log("Se envia IDRUBRO: ", id);
        return this.http.patch(`${this.endpointRubro}/${ProjectId}`, formData, null, true);
    }

    public removeRubroPDF(ProjectId:any, idDetalleRubro:any, idRubro:any): Observable<any> {
        return this.http.delete(`${this.endpointRubro}`, {body: {ProjectId, idDetalleRubro, idRubro}}, );
    }

    delete(ProjectId: string): Observable<any> {
        return this.http.delete(`${this.endpoint}/${ProjectId}`, null, true)
            .pipe(
                map((res: any) => {
                    return res || null;
                }),
            );
    }
}

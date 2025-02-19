import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { map } from 'rxjs/operators';
import { ConModel } from 'src/app/shared/models/convocatoria';

@Injectable({
  providedIn: 'root'
})
export class ConvocatoryService {

  private readonly endpoint = '/Convocatoria';

  constructor(
    private http: ApiService,
  ) { }

  isConvocatoriaResponse(obj: any): obj is { convocatoria: ConModel[] } 
   {
    return !!obj && typeof obj === 'object' && 'convocatoria' in obj;
    }

  getall(){
    return this.http.get(`${this.endpoint}`,null,true)
    .pipe(
      map((res: any) => {
        return res['convocatorias'] || null;
      }),
    )
  };


  getConveniosActivos(){
    return this.http.get(`${this.endpoint}`,null,true)
    .pipe(
      map((res: any) => {
        return res['convocatorias'] || null;
      }),
    )
  };

  getById(Convocatoria: string) {
    return this.http.get(`${this.endpoint}/${Convocatoria}`, null, true)
      .pipe(
        map((res: any) => {
          return res['convocatoria'] || null;
        }),
      );
  }

  add(Convocatoria: Partial<ConModel>){
    return this.http.post<{ convocatoria: ConModel[] }>(`${this.endpoint}`, Convocatoria)
      .pipe(
        map(res => res.convocatoria || null)
      );
}

update(ConvocatoriaId: string, Convocatoria: Partial<ConModel>){
    return this.http.patch<{ convocatoria: ConModel[] }>(`${this.endpoint}/${ConvocatoriaId}`, Convocatoria)
    .pipe(
      map(res => res.convocatoria || null)
    );
}


delete(ConvocatoriaId: string){
    return this.http.delete(`${this.endpoint}/${ConvocatoriaId}`)
    .pipe(
      map(res => {
        if (this.isConvocatoriaResponse(res)) {
          return res.convocatoria || null;
        }
        throw new Error("Respuesta inesperada");
      }),
    );
}





  
activeOrDeactivateUser(userId: string, newStatus: boolean) {
    return this.http.patch<{ convocatoria: ConModel }>(`${this.endpoint}/${userId}`, {'isActive': newStatus })
      .pipe(
        map(res => res.convocatoria || null)
      );
}


}

import {Injectable} from '@angular/core';
import {ApiService} from './api.service';
import { forkJoin } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root'
})
export class HonorariosService {
    private readonly endpoint = '/Honorario';

    constructor(private http: ApiService) {
    }

    getall() {
        return this.http.get(`${this.endpoint}`);
    }

    delete(data: any) {
        return this.http.delete(`${this.endpoint}/${data}`, null, true);
    }

    update(id: any, data:any) {
        return this.http.patch(`${this.endpoint}/${id}`, data, null, true);
    }

    validador(data: any) {
        return this.http.get(`${this.endpoint}/conteo/${data}`, null, true);
    }

    agregar(data: any) {
        return this.http.post(`${this.endpoint}`, data);
    }


    updateBygeneralHonorarios(id: any, data:any) {
        return this.http.patch(`${this.endpoint}/hng/${id}`, data, null, true);
    }

    updateAllHonorarios(year: number, smv: number) {
        const valores = {
            1  : 16.722,
            2  : 15.99,
            3  : 15.99,
            4  : 13.05,
            5  : 11.65,
            6  : 10.84,
            7  : 10.62,
            8  : 9.19,
            9  : 6.91,
            10 : 5.57,
            11 : 5.03,
            12 : 4.52,
            13 : 3.7,
            14 : 3.39,
            15 : 3.09,
            16 : 2.09,
            17 : 1.98,
            18 : 1.52,   
        };

   // Crear un array para almacenar todas las solicitudes de actualización
   const updateRequests = [];

   for (const honorarioId in valores) {
       if (valores.hasOwnProperty(honorarioId)) {
           const topeMaximo = smv * valores[honorarioId];
           const datos = {
               topeMaximo,
               slm: { year, smv }
           };
           // Añadir la solicitud de actualización al array
           updateRequests.push(
               this.http.patch(`${this.endpoint}/${honorarioId}`, datos, null, true)
           );
       }
   }

   // Ejecutar todas las solicitudes de actualización en paralelo usando forkJoin
   return forkJoin([updateRequests])  // Aquí se ha modificado la llamada
       .pipe(
           map(responses => {
               return {
                   message: 'Todos los honorarios han sido actualizados correctamente.',
                   responses
               };
           }),
           catchError(error => {
               // Si hay un error, puedes manejarlo aquí y posiblemente rethrow it
               console.error('Error al actualizar los honorarios:', error);
               throw error;
           })
       );
}

    // updateAllHonorarios(year: number, smv: number) {
    //     // Define los valores según su honorarioId
    //     const valores = {
    //         1  : 16.722,
    //         2  : 15.99,
    //         3  : 15.99,
    //         4  : 13.05,
    //         5  : 11.65,
    //         6  : 10.84,
    //         7  : 10.62,
    //         8  : 9.19,
    //         9  : 6.91,
    //         10 : 5.57,
    //         11 : 5.03,
    //         12 : 4.52,
    //         13 : 3.7,
    //         14 : 3.39,
    //         15 : 3.09,
    //         16 : 2.09,
    //         17 : 1.98,
    //         18 : 1.52,          
    //     };
    
    //     // Itera sobre cada honorarioId en los valores
    //     for (const honorarioId in valores) {
    //       if (valores.hasOwnProperty(honorarioId)) {
    //         // Calcula el nuevo topeMaximo
    //         const topeMaximo = smv * valores[honorarioId];
    
    //         // Define los datos que serán enviados al backend
    //         const datos = {
    //           topeMaximo,
    //           slm: { year, smv }
    //         };
    
    //         // Realiza la solicitud HTTP para actualizar el registro
    //         // Asume que tienes un endpoint /honorarios/:honorarioId para actualizar honorarios            
    //         this.http.patch(`${this.endpoint}/${honorarioId}`, datos, null, true)
    //         .subscribe({
    //             next: response => {
    //               console.log(`Honorario ${honorarioId} actualizado:`, response);
    //             },
    //             error: error => {
    //               console.error(`Error al actualizar el honorario ${honorarioId}:`, error);
    //             }});
    //       }
    //     }
    //   }


}

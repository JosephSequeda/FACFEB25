import { NgModule, Optional, SkipSelf } from '@angular/core';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth.interceptor';

@NgModule({
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
    // Aquí puedes agregar otros servicios, interceptores, etc., que quieras proveer a nivel global.
  ]
})
export class CoreModule { 

    constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
        if (parentModule) {
          throw new Error('CoreModule ya ha sido cargado. Debes importarlo solo en AppModule.');
        }
      }

}
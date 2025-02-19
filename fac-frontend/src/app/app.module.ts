import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap'; // Importa esto

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {AuthStorageService} from 'src/app/core/services/storage/auth-storage/auth-storage.service';
import {ApiService} from 'src/app/core/services/api.service';
import {RequestService} from 'src/app/core/services/request.service'
import {LocalStorageService} from 'src/app/core/services/storage/local-storage/local-storage.service';
import {MemoryStorageService} from 'src/app/core/services/storage/memory-storage/memory-storage.service';

@NgModule({
  declarations: [
    AppComponent,    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CoreModule,
    NgbModule,
    BrowserAnimationsModule
  ],
  providers: [
    ApiService,
    RequestService,
    AuthStorageService,
    LocalStorageService,
    MemoryStorageService],
  bootstrap: [AppComponent]
})
export class AppModule { }

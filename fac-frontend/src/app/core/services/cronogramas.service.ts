import { Injectable } from '@angular/core';
import {ApiService} from './api.service';
import { Observable } from 'rxjs';
import { CronogramaResponse } from 'src/app/shared/interfaces/cronograma.interface';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
  })
  export class CronogramasService {

    private readonly endpoint = '/cronograma';

    constructor(private http: ApiService) {}

    getByProjectId(projectId: string): Observable<CronogramaResponse> {
      return this.http.get(`${this.endpoint}/getIdProject/${projectId}`, null, true);
  }
    
  }


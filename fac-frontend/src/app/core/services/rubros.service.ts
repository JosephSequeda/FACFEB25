import { Injectable } from '@angular/core';
import {ApiService} from './api.service';
import { Observable } from 'rxjs';
import { Rubro } from 'src/app/shared/interfaces/rubro.interface';
import { map } from 'rxjs/operators';

@Injectable({
    providedIn: 'root',
  })
  export class RubrosService {

    private readonly endpoint = '/project-entry';

    constructor(private http: ApiService) {}

    getIdConv(groupCategoryId: string) {
      return this.http.get(`${this.endpoint}/getIdConv/${groupCategoryId}`, null, true)
        .pipe(
          map((res: any) => {
            return res.projectEntrys || null;
          }),
        );
    }
    
  }


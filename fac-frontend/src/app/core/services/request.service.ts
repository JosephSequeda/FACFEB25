import { Injectable } from '@angular/core';
import { AuthStorageService } from './storage/auth-storage/auth-storage.service';
import { HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RequestService {

  constructor(private authStorageService: AuthStorageService) {}

  getJsonHeader(headers?: HttpHeaders): HttpHeaders {
    return new HttpHeaders({ ...headers, 'Content-Type': 'application/json' });
  }

  getFormHeader(headers?: HttpHeaders): HttpHeaders {
    return new HttpHeaders({ ...headers, 'Content-Type': 'multipart/form-data' });
  }

  getBearerHeader(headers?: HttpHeaders): HttpHeaders {
    const token = this.authStorageService.getToken();
    if (token) {
      return new HttpHeaders({ ...headers, 'Authorization': `Bearer ${token}` });
    } else {
      return new HttpHeaders({ ...headers });
    }
  }

  getBearerFormHeader(headers?: HttpHeaders): HttpHeaders {
    const token = this.authStorageService.getToken();
    if (token) {
      return new HttpHeaders({
        ...headers, 
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'multipart/form-data'
      });
    } else {
      return new HttpHeaders({ ...headers });
    }
  }

  getTextPlainHeader(headers?: HttpHeaders): HttpHeaders {
    return new HttpHeaders({ ...headers, 'Content-Type': 'text/plain' });
  }


}

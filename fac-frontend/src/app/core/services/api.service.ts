import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { RequestService } from './request.service';
import { Observable, throwError } from 'rxjs';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { environment } from 'src/app/environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ApiService {

  readonly apiUrl: string;

  constructor(
    protected http: HttpClient,
    private router: Router,
    private request: RequestService
  ) {
    this.apiUrl = environment.apiUrl;
  }

  public post<T>(url: string, body: any, options?: any, withTokenHeader = false): Observable<T> {
    const headers = withTokenHeader ? this.request.getBearerHeader() : this.request.getJsonHeader();
    options = { headers: headers, ...options };

    return this.http.post(`${this.apiUrl}${url}`, body, options)
      .pipe(
        map(response => response as T),
        catchError(this.handleError)
      );
  }

  public get<T>(url: string, options?: any, withTokenHeader = false): Observable<T> {
    const headers = withTokenHeader ? this.request.getBearerHeader() : this.request.getJsonHeader();
    options = { headers: headers, ...options };
    return this.http.get<T>(`${this.apiUrl}${url}`, options)
    .pipe(
      map(response => response as T),
      catchError(this.handleError)
    );
  }

  public delete<T>(url: string, options?: any, withTokenHeader = false): Observable<T | ArrayBuffer> {
    const headers = withTokenHeader ? this.request.getBearerHeader() : this.request.getJsonHeader();
    options = { headers: headers, ...options };

    return this.http.delete(`${this.apiUrl}${url}`, options)
      .pipe(
       map(response => response as T),
        catchError(this.handleError)
      );
  }
  
  public patch<T>(url: string, body: any, options?: any, withTokenHeader = false): Observable<T> {
    const headers = withTokenHeader ? this.request.getBearerHeader() : this.request.getJsonHeader();
    options = { headers: headers, ...options };

    return this.http.patch(`${this.apiUrl}${url}`, body, options)
      .pipe(
        map(response => response as T),
        catchError(this.handleError)
      );
  }

  public postFirma<T>(url: string, formData: any, options?: any, withTokenHeader = false): Observable<T> {
    return this.http.post(`${this.apiUrl}${url}`, formData)
      .pipe(
        map(response => response as T),
        catchError(this.handleError)
      );
  }


  public actualizar_imagen<T>(url: string, formData: FormData, withTokenHeader = false): Observable<T> {
    const headers = withTokenHeader ? this.request.getBearerHeader() : new HttpHeaders();
  
    return this.http.patch<T>(`${this.apiUrl}${url}`, formData, { headers })
      .pipe(
        map(response => response as T),
        catchError(this.handleError)
      );
  }  


  public postForFile<T>(url: string, body: any, options?: any, withTokenHeader = false): Observable<T> {
    return this.http.post(`${this.apiUrl}${url}`, body)
      .pipe(
        map(response => response as T),
        catchError(this.handleError)
      );
  }
  
  private handleError(error: any): Observable<never> {
    console.error('An error occurred:', error);
    return throwError(() => error.message || error);
}



}

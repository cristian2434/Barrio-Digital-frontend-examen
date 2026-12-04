import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { apiConfig } from '../../auth/auth-config';

/**
 * El MsalInterceptor (configurado en app.config.ts) adjunta automáticamente
 * el header "Authorization: Bearer <token>" a cada llamada que coincida con
 * protectedResources.barrioDigitalApi.endpoint — no hace falta hacerlo a mano aquí.
 */
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = apiConfig.baseUrl;

  constructor(private http: HttpClient) {}

  get<T>(path: string): Observable<T> {
    return this.http.get<T>(`${this.baseUrl}${path}`);
  }

  post<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(`${this.baseUrl}${path}`, body);
  }

  put<T>(path: string, body: unknown): Observable<T> {
    return this.http.put<T>(`${this.baseUrl}${path}`, body);
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(`${this.baseUrl}${path}`);
  }
}

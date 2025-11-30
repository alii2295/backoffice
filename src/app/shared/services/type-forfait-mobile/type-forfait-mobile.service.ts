import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TypeForfaitMobile } from '../../models/type-forfait-mobile/type-forfait-mobile';

@Injectable({
  providedIn: 'root'
})
export class TypeForfaitMobileService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/type_forfait_mobile';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
      
    });
  }

  createTypeForfait(dto: TypeForfaitMobile): Observable<TypeForfaitMobile> {
    return this.http.post<TypeForfaitMobile>(this.apiUrl, dto, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  getAllTypeForfaits(): Observable<TypeForfaitMobile[]> {
    return this.http.get<TypeForfaitMobile[]>(this.apiUrl, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  getTypeForfaitById(id: number): Observable<TypeForfaitMobile> {
    return this.http.get<TypeForfaitMobile>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  updateTypeForfait(id: number, dto: TypeForfaitMobile): Observable<TypeForfaitMobile> {
    return this.http.put<TypeForfaitMobile>(`${this.apiUrl}/${id}`, dto, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  deleteTypeForfait(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Une erreur est survenue';
    if (error.status === 0) {
      message = 'Erreur de connexion';
    } else if (error.status === 404) {
      message = 'Type de forfait non trouvé';
    } else if (error.status === 401) {
      message = 'Non authentifié';
    } else {
      message = `Erreur ${error.status}: ${error.message}`;
    }
    console.error('[TypeForfaitMobileService]', message);
    return throwError(() => new Error(message));
  }
}

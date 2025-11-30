import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TypeForfaitInternetDTO } from '../../models/type-forfait-internet/type-forfait-internet';

@Injectable({
  providedIn: 'root'
})
export class TypeForfaitInternetService {
  private baseUrl = 'https://backend-api-3-43d9.onrender.com/api/type_forfait_internet';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  getAllTypeForfaits(): Observable<TypeForfaitInternetDTO[]> {
    return this.http.get<TypeForfaitInternetDTO[]>(this.baseUrl, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  getTypeById(id: number): Observable<TypeForfaitInternetDTO> {
    return this.http.get<TypeForfaitInternetDTO>(`${this.baseUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  createType(type: TypeForfaitInternetDTO): Observable<TypeForfaitInternetDTO> {
    return this.http.post<TypeForfaitInternetDTO>(this.baseUrl, type, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  updateType(id: number, type: TypeForfaitInternetDTO): Observable<TypeForfaitInternetDTO> {
    return this.http.put<TypeForfaitInternetDTO>(`${this.baseUrl}/${id}`, type, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  deleteType(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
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
    console.error('[TypeForfaitInternetService]', message);
    return throwError(() => new Error(message));
  }
}

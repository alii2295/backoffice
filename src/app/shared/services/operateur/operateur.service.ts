import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Operator } from '../../models/operateur/operator.model';

@Injectable({
  providedIn: 'root'
})
export class OperateurService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/operators'; 

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createOperator(dto: Operator): Observable<Operator> {
    return this.http.post<Operator>(this.apiUrl, dto, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  
getAllOperators(): Observable<Operator[]> {
  return this.http.get<Operator[]>(this.apiUrl, {
    headers: this.getAuthHeaders()
  }).pipe(
    map(operators => operators.sort((a, b) => b.idOperateur - a.idOperateur)), // Tri décroissant par ID
    catchError(this.handleError)
  );
}


  getOperatorById(id: number): Observable<Operator> {
    return this.http.get<Operator>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  updateOperator(id: number, dto: Operator): Observable<Operator> {
    return this.http.put<Operator>(`${this.apiUrl}/${id}`, dto, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  deleteOperator(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Une erreur est survenue';
    if (error.status === 0) {
      message = 'Erreur réseau';
    } else if (error.status === 404) {
      message = 'Opérateur non trouvé';
    } else if (error.status === 401) {
      message = 'Non authentifié';
    } else {
      message = `Erreur ${error.status}: ${error.message}`;
    }
    console.error('[OperatorService]', message);
    return throwError(() => new Error(message));
  }
}

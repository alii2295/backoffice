import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TypeForfaitGazDTO } from '../../models/type-forfait-gaz/type-forfait-gaz.model';

@Injectable({
  providedIn: 'root'
})
export class TypeForfaitGazService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/type_forfait_gaz';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getAllTypes(): Observable<TypeForfaitGazDTO[]> {
    return this.http.get<TypeForfaitGazDTO[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  getTypeById(id: number): Observable<TypeForfaitGazDTO> {
    return this.http.get<TypeForfaitGazDTO>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  createType(typeData: TypeForfaitGazDTO): Observable<TypeForfaitGazDTO> {
    return this.http.post<TypeForfaitGazDTO>(this.apiUrl, typeData, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error creating type:', error);
        return throwError(() => error);
      })
    );
  }

  updateType(id: number, data: TypeForfaitGazDTO): Observable<TypeForfaitGazDTO> {
    return this.http.put<TypeForfaitGazDTO>(`${this.apiUrl}/${id}`, data, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error updating type:', error);
        return throwError(() => error);
      })
    );
  }

  deleteType(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error deleting type:', error);
        return throwError(() => error);
      })
    );
  }
}
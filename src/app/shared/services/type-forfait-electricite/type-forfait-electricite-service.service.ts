import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { TypeForfaitElectriciteDTO } from '../../models/type-forfait-electricite/type-forfait-electricite.model';

@Injectable({
  providedIn: 'root'
})
export class TypeForfaitElectriciteService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/type_forfait_electricite';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getAllTypeForfaits(): Observable<TypeForfaitElectriciteDTO[]> {
    return this.http.get<TypeForfaitElectriciteDTO[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  getTypeById(id: number): Observable<TypeForfaitElectriciteDTO> {
    return this.http.get<TypeForfaitElectriciteDTO>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  createType(typeData: TypeForfaitElectriciteDTO): Observable<TypeForfaitElectriciteDTO> {
    return this.http.post<TypeForfaitElectriciteDTO>(this.apiUrl, typeData, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error creating type:', error);
        return throwError(() => error);
      })
    );
  }

  updateType(id: number, data: TypeForfaitElectriciteDTO): Observable<TypeForfaitElectriciteDTO> {
    return this.http.put<TypeForfaitElectriciteDTO>(`${this.apiUrl}/${id}`, data, {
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
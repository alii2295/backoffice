import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ForfaitElectriciteDTO } from '../../models/Forfait-electricite/forfait-electricite.model';

@Injectable({
  providedIn: 'root'
})
export class ForfaitElectriciteService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/forfait_electricite';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

getAllForfaits(): Observable<ForfaitElectriciteDTO[]> {
  return this.http.get<ForfaitElectriciteDTO[]>(this.apiUrl).pipe(
    map(forfaits => forfaits
      .sort((a, b) => b.idForfait - a.idForfait) // Tri décroissant par ID
      .map(forfait => ({
        ...forfait,
        offerType: 'electricite' // Champ unifié
      }))
    ),
    catchError(error => {
      console.error('Erreur API:', error);
      return throwError(() => error);
    })
  );
}


  getForfaitById(id: number): Observable<ForfaitElectriciteDTO> {
    if (!id || isNaN(id)) {
      return throwError(() => new Error('ID invalide'));
    }
    return this.http.get<ForfaitElectriciteDTO>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  createForfait(forfaitData: ForfaitElectriciteDTO): Observable<ForfaitElectriciteDTO> {
    const payload = this.transformForfaitData(forfaitData);
    return this.http.post<ForfaitElectriciteDTO>(this.apiUrl, payload, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error creating forfait:', error);
        return throwError(() => error);
      })
    );
  }

  private transformForfaitData(data: ForfaitElectriciteDTO): any {
    return {
      ...data,
      typesForfait: data.typesForfait?.map(type => ({ id: type.id })) || []
    };
  }

  updateForfait(id: number, data: ForfaitElectriciteDTO): Observable<ForfaitElectriciteDTO> {
    return this.http.put<ForfaitElectriciteDTO>(`${this.apiUrl}/${id}`, data, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error updating forfait:', error);
        return throwError(() => error);
      })
    );
  }

  deleteForfait(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error deleting forfait:', error);
        return throwError(() => error);
      })
    );
  }
}
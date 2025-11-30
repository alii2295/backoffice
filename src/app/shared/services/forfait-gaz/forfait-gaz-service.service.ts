import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ForfaitGazDTO } from '../../models/Forfait-gaz/forfait-gaz.model';

@Injectable({
  providedIn: 'root'
})
export class ForfaitGazService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/forfait_gaz';

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

getAllForfaits(): Observable<ForfaitGazDTO[]> {
  return this.http.get<ForfaitGazDTO[]>(this.apiUrl).pipe(
    map(forfaits => forfaits
      .sort((a, b) => b.idForfaitGaz - a.idForfaitGaz) // Tri décroissant par ID
      .map(forfait => ({
        ...forfait,
        offerType: 'gaz' // Champ unifié
      }))
    ),
    catchError(error => {
      console.error('Erreur API:', error);
      return throwError(() => error);
    })
  );
}


  getForfaitById(id: number): Observable<ForfaitGazDTO> {
    if (!id || isNaN(id)) {
      return throwError(() => new Error('ID invalide'));
    }
    return this.http.get<ForfaitGazDTO>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  createForfait(forfaitData: ForfaitGazDTO): Observable<ForfaitGazDTO> {
    const payload = this.transformForfaitData(forfaitData);
    return this.http.post<ForfaitGazDTO>(this.apiUrl, payload, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Error creating forfait:', error);
        return throwError(() => error);
      })
    );
  }

  private transformForfaitData(data: ForfaitGazDTO): any {
    return {
      ...data,
      typesForfait: data.typesForfait?.map(type => ({ id: type.id })) || []
    };
  }

  updateForfait(id: number, data: ForfaitGazDTO): Observable<ForfaitGazDTO> {
    return this.http.put<ForfaitGazDTO>(`${this.apiUrl}/${id}`, data, {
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
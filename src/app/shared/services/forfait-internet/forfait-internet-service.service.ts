import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { ForfaitInternetDTO } from '../../models/Forfait-internet/forfait-internet.model';

@Injectable({
  providedIn: 'root'
})
export class ForfaitInternetService {

  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/forfait_internet';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

getAllForfaits(): Observable<any[]> {
  return this.http.get<any[]>(this.apiUrl).pipe(
    map(offers => offers
      .sort((a, b) => b.id - a.id) // Trie du plus récent au plus ancien
      .map(offer => ({
        ...offer,
        offerType: 'internet'
      }))
    )
  );
}

  getForfaitById(id: number): Observable<ForfaitInternetDTO> {
    if (!id || isNaN(id)) {
      return throwError(() => new Error('ID invalide'));
    }
  
    return this.http.get<ForfaitInternetDTO>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(
      catchError(error => {
        console.error('Erreur API:', error);
        return throwError(() => error);
      })
    );
  }

  
  createForfait(forfaitData: any): Observable<any> {
    // Transformation des données pour le backend
    const payload = this.transformForfaitData(forfaitData);
    
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
    });

    return this.http.post(this.apiUrl, payload, { headers }).pipe(
      catchError(error => {
        console.error('Error creating forfait:', error);
        return throwError(() => error);
      })
    );
  }

  private transformForfaitData(data: any): any {
    return {
      ...data,
      typesForfait: data.selectedTypesForfait?.map((id: number) => ({ id })) || []
    };
  }

  updateForfait(id: number, data: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, data, {
      headers: this.getAuthHeaders()
    });
  }

  deleteForfait(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    });
  }
}

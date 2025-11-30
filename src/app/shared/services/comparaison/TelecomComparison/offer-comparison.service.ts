import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of, throwError, timer } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiResponse, ComparisonResult, NewInternetOffer, NewMobileOffer } from '../../../models/nouvellesForfaits/TelecomComparison-result.model';

@Injectable({
  providedIn: 'root'
})
export class OfferComparisonService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  compareOffers(): Observable<ComparisonResult> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/telecom/offers/compare`, {
      headers: this.getAuthHeaders()
    }).pipe(
      map(response => {
        if (response.status !== 'success') {
          throw new Error(response.message || 'Erreur lors de la récupération des offres');
        }
        return {
          ...response.data,
          timestamp: new Date(response.data.timestamp)
        };
      }),
      catchError(error => {
        console.error('Erreur lors de la comparaison des offres:', error);
        return throwError(() => error);
      })
    );
  }




triggerScrapingAndRefresh(): Observable<ComparisonResult> {
  return this.http.post(`${this.apiUrl}/trigger-flask-scraping`, {}, {
    headers: this.getAuthHeaders(),
    responseType: 'text' // Accepte la réponse texte
  }).pipe(
    switchMap(() => {
      // Attend 5 secondes pour laisser le temps au scraping de se faire
      return timer(5000).pipe(
        switchMap(() => this.compareOffers()) // Relance la comparaison
      );
    }),
    catchError(error => {
      console.error('Erreur complète:', error);
      return throwError(() => new Error('Échec du scraping ou de la comparaison'));
    })
  );
}

deleteMobileOffer(offer: NewMobileOffer): Observable<any> {
  return this.http.delete(`${this.apiUrl}/telecom/offers/mobile/delete`, {
    headers: this.getAuthHeaders(),
    body: offer
  }).pipe(
    catchError(error => {
      console.error('Erreur lors de la suppression:', error);
      return throwError(() => error);
    })
  );
}

deleteInternetOffer(offer: NewInternetOffer): Observable<any> {
  return this.http.delete(`${this.apiUrl}/telecom/offers/internet/delete`, {
    headers: this.getAuthHeaders(),
    body: offer
  }).pipe(
    catchError(error => {
      console.error('Erreur lors de la suppression:', error);
      return throwError(() => error);
    })
  );
}
}
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, of, throwError, timer } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ApiResponse, EnergyComparisonResult, NewElectricityOffer, NewGazOffer } from '../../../models/nouvellesForfaits/EnergieComparison-result.model';

@Injectable({
  providedIn: 'root'
})
export class EnergyOfferComparisonService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  compareEnergyOffers(): Observable<EnergyComparisonResult> {
    return this.http.get<ApiResponse>(`${this.apiUrl}/energy/offers/compare`, {
      headers: this.getAuthHeaders()
    }).pipe(
      map(response => {
        if (response.status !== 'success') {
          throw new Error(response.message || 'Erreur lors de la récupération des offres énergie');
        }
        return {
          ...response.data,
          timestamp: new Date(response.data.timestamp)
        };
      }),
      catchError(error => {
        console.error('Erreur lors de la comparaison des offres énergie:', error);
        return throwError(() => error);
      })
    );
  }

  triggerScrapingAndRefresh(): Observable<EnergyComparisonResult> {
    return this.http.post(`${this.apiUrl}/trigger-flask-scraping/energy`, {}, {
      headers: this.getAuthHeaders(),
      responseType: 'text'
    }).pipe(
      switchMap(() => {
        // Attend 5 secondes pour laisser le temps au scraping de se faire
        return timer(5000).pipe(
          switchMap(() => this.compareEnergyOffers())
        );
      }),
      catchError(error => {
        console.error('Erreur complète:', error);
        return throwError(() => new Error('Échec du scraping ou de la comparaison énergie'));
      })
    );
  }

  deleteElectricityOffer(offer: NewElectricityOffer): Observable<any> {
    return this.http.delete<ApiResponse>(`${this.apiUrl}/energy/offers/electricity/delete`, {
      headers: this.getAuthHeaders(),
      body: this.mapToBackendFormat(offer, 'electricity')
    }).pipe(
      catchError(error => {
        console.error('Erreur suppression offre électricité:', error);
        return throwError(() => error);
      })
    );
  }

  deleteGazOffer(offer: NewGazOffer): Observable<any> {
    return this.http.delete<ApiResponse>(`${this.apiUrl}/energy/offers/gaz/delete`, {
      headers: this.getAuthHeaders(),
      body: this.mapToBackendFormat(offer, 'gaz')
    }).pipe(
      catchError(error => {
        console.error('Erreur suppression offre gaz:', error);
        return throwError(() => error);
      })
    );
  }

  private mapToBackendFormat(offer: NewElectricityOffer | NewGazOffer, type: 'electricity' | 'gaz'): any {
    const baseData = {
      nom_offre: offer.nomOffre,
      fournisseur: offer.fournisseur,
      promotion: offer.promotion,
      description: offer.description,
      lien_details: offer.lienDetails,
      lien_offre: offer.lienOffre
    };

    if (type === 'gaz') {
      return {
        ...baseData,
        biogaz_percent: (offer as NewGazOffer).biogazPercent
      };
    }

    return baseData;
  }
}
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { Fournisseur } from '../../models/Fournisseur/fournisseur.model';

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {
  private apiUrl = 'https://backend-api-3-43d9.onrender.com/api/fournisseur'; 
  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createFournisseur(dto: Fournisseur): Observable<Fournisseur> {
    return this.http.post<Fournisseur>(this.apiUrl, dto, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

getAllFournisseurs(): Observable<Fournisseur[]> {
  return this.http.get<Fournisseur[]>(this.apiUrl, {
    headers: this.getAuthHeaders()
  }).pipe(
    map(fournisseurs => fournisseurs.sort((a, b) => b.idFournisseur - a.idFournisseur)), // Tri décroissant
    catchError(this.handleError)
  );
}


  getFournisseurById(id: number): Observable<Fournisseur> {
    return this.http.get<Fournisseur>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  updateFournisseur(id: number, dto: Fournisseur): Observable<Fournisseur> {
    return this.http.put<Fournisseur>(`${this.apiUrl}/${id}`, dto, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  deleteFournisseur(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.getAuthHeaders()
    }).pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Une erreur est survenue';
    if (error.status === 0) {
      message = 'Erreur réseau';
    } else if (error.status === 404) {
      message = 'Fournisseur non trouvé';
    } else if (error.status === 401) {
      message = 'Non authentifié';
    } else {
      message = `Erreur ${error.status}: ${error.message}`;
    }
    console.error('[FournisseurService]', message);
    return throwError(() => new Error(message));
  }
}

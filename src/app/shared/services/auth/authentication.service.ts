import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { JwtHelperService } from '@auth0/angular-jwt';
import { AuthenticationResponse } from '../../models/authentication-response';
import { RegisterRequest } from '../../models/register-request';
import { AuthenticationRequest } from '../../models/authentication-request';
import { VerificationRequest } from '../../models/verification-request';
import { Route, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {
  private baseUrl = 'https://backend-api-3-43d9.onrender.com/api/v1/auth';

  constructor(
    private http: HttpClient,
    private jwtHelper: JwtHelperService,
    private router: Router,
  ) { }

  // Auth methods
  register(registerRequest: RegisterRequest) {
    return this.http.post<AuthenticationResponse>(
      `${this.baseUrl}/register`, registerRequest
    );
  }

  login(authRequest: AuthenticationRequest) {
    return this.http.post<AuthenticationResponse>(
      `${this.baseUrl}/authenticate`, authRequest
    );
  }

  verifyCode(verificationRequest: VerificationRequest) {
    return this.http.post<AuthenticationResponse>(
      `${this.baseUrl}/verify`, verificationRequest
    );
  }

  // Token management
  storeToken(token: string): boolean {
    if (!this.isValidJWT(token)) {
      console.error('Invalid JWT token format');
      return false;
    }
    
    localStorage.setItem('token', token);
    return true;
  }

  getToken(): string | null {
    const token = localStorage.getItem('token');
    return token && this.isValidJWT(token) ? token : null;
  }

  clearToken(): void {
    localStorage.removeItem('token');
  }

  // Token validation
  private isValidJWT(token: string): boolean {
    try {
      const parts = token.split('.');
      return parts.length === 3 && 
             parts[0].length > 0 && 
             parts[1].length > 0 && 
             parts[2].length > 0;
    } catch (e) {
      return false;
    }
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    try {
      return !this.jwtHelper.isTokenExpired(token);
    } catch (e) {
      console.error('Token validation error:', e);
      return false;
    }
  }

  getRoleFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;
    
    try {
      const decodedToken = this.jwtHelper.decodeToken(token);
      return decodedToken?.role || null;
    } catch (e) {
      console.error('Token decoding error:', e);
      return null;
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
  
}
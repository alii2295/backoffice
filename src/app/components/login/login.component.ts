import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { AuthenticationRequest } from '../../shared/models/authentication-request';
import { AuthenticationService } from '../../shared/models/authentication.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    FormsModule, 
    CommonModule,
    RouterModule
  ],  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  authRequest: AuthenticationRequest = {};
  isLoading = false;

  constructor(
    public authService: AuthenticationService,
    private router: Router
  ) {}

  login() {
    this.isLoading = true;
    
    this.authService.login(this.authRequest).subscribe({
      next: (response) => {
        this.isLoading = false;
        
        if (response.token) {
          const tokenStored = this.authService.storeToken(response.token);
          
          if (tokenStored) {
            this.showSuccessAlert();
          } else {
            this.showInvalidTokenError();
          }
        } else {
          this.showNoTokenError();
        }
      },
      error: (err) => {
        this.isLoading = false;
        this.showLoginError(err);
      }
    });
  }

  private showSuccessAlert() {
    Swal.fire({
      icon: 'success',
      title: 'Connexion réussie',
      text: 'Redirection en cours...',
      confirmButtonColor: '#6366F1',
      timer: 1500,
      didClose: () => {
        this.router.navigate(['/dashboard']);
      }
    });
  }

  private showInvalidTokenError() {
    Swal.fire({
      icon: 'error',
      title: 'Erreur technique',
      text: 'Le token reçu est invalide. Veuillez réessayer.',
      confirmButtonColor: '#6366F1'
    });
  }

  private showNoTokenError() {
    Swal.fire({
      icon: 'error',
      title: 'Erreur',
      text: 'Aucun token reçu dans la réponse.',
      confirmButtonColor: '#6366F1'
    });
  }

  private showLoginError(err: any) {
    Swal.fire({
      icon: 'error',
      title: 'Erreur de connexion',
      text: err?.error?.message || 'Identifiants incorrects ou serveur indisponible.',
      confirmButtonColor: '#6366F1'
    });
  }
}

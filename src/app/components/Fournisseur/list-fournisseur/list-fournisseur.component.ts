import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FournisseurService } from '../../../shared/services/fournisseur/fournisseur.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { Fournisseur } from '../../../shared/models/Fournisseur/fournisseur.model';

@Component({
  selector: 'app-list-fournisseur',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HttpClientModule],
  templateUrl: './list-fournisseur.component.html'
})
export class ListFournisseurComponent implements OnInit {
  fournisseurs: (Fournisseur & { sanitizedLogo?: SafeResourceUrl })[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;
  isLoading: boolean = true;

  constructor(
    private fournisseurService: FournisseurService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.loadFournisseurs();
  }

  loadFournisseurs(): void {
    this.isLoading = true;
    this.fournisseurService.getAllFournisseurs().subscribe({
      next: (data) => {
        this.fournisseurs = data.map(f => ({
          ...f,
          sanitizedLogo: this.sanitizeUrl(f.logoFournisseur),
          urlDuSite: this.normalizeUrl(f.urlDuSite)
        }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des fournisseurs :', err);
        this.isLoading = false;
        Swal.fire({
          title: 'Erreur',
          text: 'Impossible de charger les fournisseurs',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      },
    });
  }

  sanitizeUrl(url: string): SafeResourceUrl {
    if (!url) return this.sanitizer.bypassSecurityTrustResourceUrl('assets/default-logo.png');
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  normalizeUrl(url: string): string {
    if (!url) return '#';
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return `https://${url}`;
    }
    return url;
  }

  getDomainFromUrl(url: string): string {
    if (!url || url === '#') return 'N/A';
    
    try {
      const domain = new URL(url).hostname.replace('www.', '');
      return domain.length > 25 ? `${domain.substring(0, 22)}...` : domain;
    } catch {
      return url.length > 25 ? `${url.substring(0, 22)}...` : url;
    }
  }

  async copyToClipboard(text: string): Promise<void> {
    if (text === '#') return;
    
    try {
      await navigator.clipboard.writeText(text);
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Lien copié!',
        showConfirmButton: false,
        timer: 1500,
        toast: true,
        background: '#f0fdf4',
        iconColor: '#10b981'
      });
    } catch (err) {
      console.error('Erreur lors de la copie:', err);
      Swal.fire({
        position: 'top-end',
        icon: 'error',
        title: 'Échec de la copie',
        showConfirmButton: false,
        timer: 1500,
        toast: true
      });
    }
  }

  filteredFournisseurs(): (Fournisseur & { sanitizedLogo?: SafeResourceUrl })[] {
    if (!this.searchTerm.trim()) return this.fournisseurs;
    
    return this.fournisseurs.filter(f =>
      f.fournisseurName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      (f.urlDuSite && f.urlDuSite.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
  }

  paginatedFournisseurs(): (Fournisseur & { sanitizedLogo?: SafeResourceUrl })[] {
    const filtered = this.filteredFournisseurs();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredFournisseurs().length / this.itemsPerPage) || 1;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  modifierFournisseur(fournisseur: Fournisseur): void {
    this.router.navigate(['/update-fournisseur', fournisseur.idFournisseur]);
  }

  supprimerFournisseur(fournisseur: Fournisseur): void {
    Swal.fire({
      title: `Supprimer "${fournisseur.fournisseurName}" ?`,
      text: "Cette action est irréversible!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Oui, supprimer!',
      cancelButtonText: 'Annuler',
      backdrop: `
        rgba(16, 185, 129, 0.1)
        url("/assets/trash-animation.gif")
        left top
        no-repeat
      `
    }).then((result) => {
      if (result.isConfirmed) {
        this.fournisseurService.deleteFournisseur(fournisseur.idFournisseur).subscribe({
          next: () => {
            Swal.fire({
              title: 'Supprimé!',
              text: 'Le fournisseur a été supprimé.',
              icon: 'success',
              confirmButtonColor: '#10b981',
              timer: 1500
            });
            this.loadFournisseurs();
          },
          error: (err) => {
            console.error('Erreur lors de la suppression :', err);
            Swal.fire({
              title: 'Erreur',
              text: 'La suppression a échoué',
              icon: 'error',
              confirmButtonText: 'OK'
            });
          }
        });
      }
    });
  }

  goToAddFournisseur(): void {
    this.router.navigate(['/add-fournisseur']);
  }
}
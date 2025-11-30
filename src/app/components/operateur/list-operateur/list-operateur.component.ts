import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';
import { Operator } from '../../../shared/models/operateur/operator.model';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-listOperateur',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterModule],
  templateUrl: './list-operateur.component.html',
})
export class ListOperateurComponent implements OnInit {
  operators: (Operator & { sanitizedLogo?: SafeResourceUrl })[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;
  isLoading: boolean = true;

  constructor(
    private operatorService: OperateurService,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.loadOperators();
  }

  loadOperators(): void {
    this.isLoading = true;
    this.operatorService.getAllOperators().subscribe({
      next: (data) => {
        this.operators = data.map(op => ({
          ...op,
          sanitizedLogo: this.sanitizeUrl(op.logoOperator),
          urlDuSite: this.normalizeUrl(op.urlDuSite)
        }));
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des opérateurs :', err);
        this.isLoading = false;
        Swal.fire({
          title: 'Erreur',
          text: 'Impossible de charger les opérateurs',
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
        iconColor: '#3b82f6'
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

  filteredOperators(): (Operator & { sanitizedLogo?: SafeResourceUrl })[] {
    if (!this.searchTerm.trim()) return this.operators;
    
    return this.operators.filter(op =>
      op.operateurName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      (op.urlDuSite && op.urlDuSite.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
  }

  paginatedOperators(): (Operator & { sanitizedLogo?: SafeResourceUrl })[] {
    const filtered = this.filteredOperators();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredOperators().length / this.itemsPerPage) || 1;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  modifierOperator(operator: Operator): void {
    this.router.navigate(['/update-operator', operator.idOperateur]);
  }

  supprimerOperator(operator: Operator): void {
    Swal.fire({
      title: `Supprimer "${operator.operateurName}" ?`,
      text: "Cette action est irréversible!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3b82f6',
      cancelButtonColor: '#ef4444',
      confirmButtonText: 'Oui, supprimer!',
      cancelButtonText: 'Annuler',
      backdrop: `
        rgba(59, 130, 246, 0.1)
        url("/assets/trash-animation.gif")
        left top
        no-repeat
      `
    }).then((result) => {
      if (result.isConfirmed) {
        this.operatorService.deleteOperator(operator.idOperateur).subscribe({
          next: () => {
            Swal.fire({
              title: 'Supprimé!',
              text: 'L\'opérateur a été supprimé.',
              icon: 'success',
              confirmButtonColor: '#3b82f6',
              timer: 1500
            });
            this.loadOperators();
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

  goToAddOperator(): void {
    this.router.navigate(['/add-operator']);
  }
}
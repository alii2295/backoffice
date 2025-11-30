import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ForfaitInternetDTO } from '../../../shared/models/Forfait-internet/forfait-internet.model';
import { ForfaitInternetService } from '../../../shared/services/forfait-internet/forfait-internet-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-forfait-internet',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
  ],
  templateUrl: './list-forfait-internet.component.html',
  styleUrls: ['./list-forfait-internet.component.css'] 
})
export class ListForfaitInternetComponent implements OnInit {
refresh() {
throw new Error('Method not implemented.');
}
  forfaits: ForfaitInternetDTO[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(
    private forfaitService: ForfaitInternetService,
    private router: Router
  ) {}

ngOnInit(): void {
  this.forfaitService.getAllForfaits().subscribe({
    next: (data) => {
      this.forfaits = data.map(forfait => ({
        ...forfait,
        isWithTV: forfait.withTV || forfait.nbChaineTV > 0,
        isWithPromotion: forfait.withPromotion,
        isRoamingIncluded: forfait.roamingIncluded,
        roamingRegions: forfait.roamingRegions || []
      }));
      console.log('Forfaits transformés:', this.forfaits);
    }
  });
}
  // 🔍 Filtrage par mot-clé
  filteredForfaits(): ForfaitInternetDTO[] {
    return this.forfaits.filter(forfait =>
      forfait.name?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // 📄 Pagination
  paginatedForfaits(): ForfaitInternetDTO[] {
    const filtered = this.filteredForfaits();
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return filtered.slice(start, start + this.itemsPerPage);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredForfaits().length / this.itemsPerPage) || 1;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  refreshDisplay(): void {
    this.currentPage = 1;
  }

  modifierForfait(forfait: ForfaitInternetDTO): void {
    this.router.navigate(['/update-forfait-internet',  forfait.id]); 
  }

  supprimerForfait(forfait: ForfaitInternetDTO): void {
    Swal.fire({
      title: `Voulez-vous vraiment supprimer le forfait "${forfait.name}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.forfaitService.deleteForfait(forfait.id).subscribe({
          next: () => {
            this.forfaits = this.forfaits.filter(f => f.id !== forfait.id);
            console.log('Forfait supprimé avec succès');
            if (this.paginatedForfaits().length === 0 && this.currentPage > 1) {
              this.previousPage();
            }
          },
          error: (err) => {
            console.error('Erreur lors de la suppression du forfait :', err);
          }
        });
      }
    });
  }

 
  goToAddForfaitInternet() {
    this.router.navigate(['/add-forfait-internet']);
  }
  voirDetails(forfait: ForfaitInternetDTO): void {
    // Exemple de navigation vers les détails
    // this.router.navigate(['/forfait-internet/details', forfait.id]);
  }
}

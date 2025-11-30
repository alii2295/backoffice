import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ForfaitMobileService } from '../../../shared/services/forfait-mobile/forfait-mobile.service';
import { Router, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ForfaitMobile } from '../../../shared/models/Forfait-mobile/forfait-mobile.model';
import Swal from 'sweetalert2';  

@Component({
  selector: 'app-list-forfait-mobile',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
  ],
  templateUrl: './list-forfait-mobile.component.html',
  styleUrls: ['./list-forfait-mobile.component.css'] // ✅ corrigé styleUrl => styleUrls
})
export class ListForfaitMobileComponent implements OnInit {
  forfaits: ForfaitMobile[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(
    private forfaitService: ForfaitMobileService,
    private router: Router
  ) {}

ngOnInit(): void {
  this.forfaitService.getAllForfaits().subscribe({
    next: (data) => {
      this.forfaits = data.map(forfait => ({
        ...forfait,
        isWithTV: forfait.nbChaineTV > 0 ,
        isWithPromotion: forfait.withPromotion,

      }));
      console.log('Forfaits transformés :', this.forfaits);
    }
  });
}


  // 🔍 Recherche + pagination
  filteredForfaits(): ForfaitMobile[] {
    return this.forfaits.filter(forfait =>
      forfait.name?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  paginatedForfaits(): ForfaitMobile[] {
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

  // 🔄 Méthode pour réinitialiser la pagination si nécessaire
  refreshDisplay(): void {
    this.currentPage = 1;
  }

  // ⚙️ Méthodes de gestion (à implémenter selon la logique de ton projet)
  modifierForfait(forfait: ForfaitMobile): void {
    console.log('Navigation vers édition avec ID:', forfait.id); 
    console.log('Forfait sélectionné:', JSON.stringify(forfait));
    this.router.navigate(['/ForfaitMobile/edit', forfait.id]);
  }

  supprimerForfait(forfait: ForfaitMobile): void {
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
            // ✅ Supprimer localement le forfait de la liste
            this.forfaits = this.forfaits.filter(f => f.id !== forfait.id);
            console.log('Forfait supprimé avec succès');
            // 🔄 Réinitialise la pagination si la page devient vide
            if (this.paginatedForfaits().length === 0 && this.currentPage > 1) {
              this.previousPage();
            }
          },
          error: (err) => {
            console.error('Erreur lors de la suppression du forfait', err);
          }
        });
      }
    });
  }
 
  goToAddForfaitMobile() {
    this.router.navigate(['/add-forfait-mobile']);
  }
  
  voirDetails(forfait: ForfaitMobile): void {
    // Exemple : this.router.navigate(['/forfait/details', forfait.id]);
  }
}

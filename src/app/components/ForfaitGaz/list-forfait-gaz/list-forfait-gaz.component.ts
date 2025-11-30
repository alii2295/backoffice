import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { ForfaitGazDTO } from '../../../shared/models/Forfait-gaz/forfait-gaz.model';
import { ForfaitGazService } from '../../../shared/services/forfait-gaz/forfait-gaz-service.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-forfait-gaz',
 standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
  ],
  templateUrl: './list-forfait-gaz.component.html',
  styleUrl: './list-forfait-gaz.component.css'
})
export class ListForfaitGazComponent implements OnInit {
  forfaits: ForfaitGazDTO[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 5;

  constructor(
    private forfaitService: ForfaitGazService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadForfaits();
  }

  loadForfaits(): void {
    this.forfaitService.getAllForfaits().subscribe({
      next: (data) => {
        this.forfaits = data;
        console.log('Forfaits Gaz chargés :', data);
        
      },
      error: (err) => {
        console.error('Erreur lors du chargement des forfaits :', err);
      },
    });
  }

  filteredForfaits(): ForfaitGazDTO[] {
    return this.forfaits.filter(forfait =>
      forfait.nomForfait?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      forfait.fournisseurName?.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  paginatedForfaits(): ForfaitGazDTO[] {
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

  modifierForfait(forfait: ForfaitGazDTO): void {
    this.router.navigate(['/update-forfait-gaz', forfait.idForfaitGaz]); 
  }

  supprimerForfait(forfait: ForfaitGazDTO): void {
    Swal.fire({
      title: `Voulez-vous vraiment supprimer le forfait "${forfait.nomForfait}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
    }).then((result) => {
      if (result.isConfirmed) {
        this.forfaitService.deleteForfait(forfait.idForfaitGaz).subscribe({
          next: () => {
            this.forfaits = this.forfaits.filter(f => f.idForfaitGaz !== forfait.idForfaitGaz);
            Swal.fire('Supprimé!', 'Le forfait a été supprimé.', 'success');
            if (this.paginatedForfaits().length === 0 && this.currentPage > 1) {
              this.previousPage();
            }
          },
          error: (err) => {
            console.error('Erreur lors de la suppression du forfait :', err);
            Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression.', 'error');
          }
        });
      }
    });
  }

  goToAddForfaitGaz() {
    this.router.navigate(['/add-forfait-gaz']);
  }

  voirDetails(forfait: ForfaitGazDTO): void {
    this.router.navigate(['/forfait-gaz/details', forfait.idForfaitGaz]);
  }
}

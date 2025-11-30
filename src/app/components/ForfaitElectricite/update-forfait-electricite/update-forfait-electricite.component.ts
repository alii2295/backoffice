// update-forfait-electricite.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ForfaitElectriciteDTO, OptionTarifaireElectricite, OrigineElectricite, ServiceInclus, TypeTarif } from '../../../shared/models/Forfait-electricite/forfait-electricite.model';
import { TypeForfaitElectriciteDTO } from '../../../shared/models/type-forfait-electricite/type-forfait-electricite.model';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ForfaitElectriciteService } from '../../../shared/services/forfait-electricite/forfait-electricite-service.service';
import { TypeForfaitElectriciteService } from '../../../shared/services/type-forfait-electricite/type-forfait-electricite-service.service';

@Component({
  selector: 'app-update-forfait-electricite',
  standalone: true,
  templateUrl: './update-forfait-electricite.component.html',
  styleUrls: ['./update-forfait-electricite.component.css'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class UpdateForfaitElectriciteComponent implements OnInit {
  forfait: ForfaitElectriciteDTO | null = null;
  typeForfait: TypeForfaitElectriciteDTO[] = [];
  optionsTarifaires = Object.values(OptionTarifaireElectricite);
  originesElectricite = Object.values(OrigineElectricite);
  servicesInclus = Object.values(ServiceInclus);
  typeTarifs = Object.values(TypeTarif);
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private forfaitService: ForfaitElectriciteService,
    private typeForfaitElectriciteService: TypeForfaitElectriciteService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && !isNaN(+id)) {
      this.loadForfait(+id);
      this.loadTypesForfait();
    } else {
      this.handleInvalidId();
    }
  }

  loadForfait(id: number): void {
    this.isLoading = true;
    this.forfaitService.getForfaitById(id).subscribe({
      next: (data) => {
        this.forfait = data;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement du forfait électricité';
        this.isLoading = false;
        console.error(err);
        setTimeout(() => this.router.navigate(['/ForfaitElectricite']), 3000);
      }
    });
  }

  loadTypesForfait(): void {
    this.typeForfaitElectriciteService.getAllTypeForfaits().subscribe({
      next: (data) => {
        this.typeForfait = data;
      },
      error: (err) => {
        console.error('Erreur chargement types de forfaits électricité', err);
      }
    });
  }

  onSubmit(): void {
    if (!this.forfait) return;

    this.isLoading = true;
    this.forfaitService.updateForfait(this.forfait.idForfait, this.forfait).subscribe({
      next: () => {
        this.router.navigate(['/ForfaitElectricite']);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la mise à jour du forfait électricité';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  handleInvalidId(): void {
    this.errorMessage = 'ID du forfait électricité invalide ou manquant';
    this.isLoading = false;
    setTimeout(() => this.router.navigate(['/ForfaitElectricite']), 2000);
  }

  goBack(): void {
    this.router.navigate(['/ForfaitElectricite']);
  }

  trackByFn(index: number, item: any): any {
    return item.id || index;
  }
}
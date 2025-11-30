// update-forfait-gaz.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ForfaitGazDTO, OptionTarifaireGaz, OrigineEnergie, ServiceInclus, TypeTarif } from '../../../shared/models/Forfait-gaz/forfait-gaz.model';
import { TypeForfaitGazDTO } from '../../../shared/models/type-forfait-gaz/type-forfait-gaz.model';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ForfaitGazService } from '../../../shared/services/forfait-gaz/forfait-gaz-service.service';
import { TypeForfaitGazService } from '../../../shared/services/type-forfait-gaz/type-forfait-gaz-service.service';

@Component({
  selector: 'app-update-forfait-gaz',
  standalone: true,
  templateUrl: './update-forfait-gaz.component.html',
  styleUrls: ['./update-forfait-gaz.component.css'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class UpdateForfaitGazComponent implements OnInit {
  forfait: ForfaitGazDTO | null = null;
  typeForfait: TypeForfaitGazDTO[] = [];
  optionsTarifaires = Object.values(OptionTarifaireGaz);
  originesEnergie = Object.values(OrigineEnergie);
  servicesInclus = Object.values(ServiceInclus);
  typeTarifs = Object.values(TypeTarif);
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private forfaitService: ForfaitGazService,
    private typeForfaitGazService: TypeForfaitGazService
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
        this.errorMessage = 'Erreur lors du chargement du forfait gaz';
        this.isLoading = false;
        console.error(err);
        setTimeout(() => this.router.navigate(['/ForfaitGaz']), 3000);
      }
    });
  }

  loadTypesForfait(): void {
    this.typeForfaitGazService.getAllTypes().subscribe({
      next: (data) => {
        this.typeForfait = data;
      },
      error: (err) => {
        console.error('Erreur chargement types de forfaits gaz', err);
      }
    });
  }

  onSubmit(): void {
    if (!this.forfait) return;

    this.isLoading = true;
    this.forfaitService.updateForfait(this.forfait.idForfaitGaz, this.forfait).subscribe({
      next: () => {
        this.router.navigate(['/ForfaitGaz']);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la mise à jour du forfait gaz';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  handleInvalidId(): void {
    this.errorMessage = 'ID du forfait gaz invalide ou manquant';
    this.isLoading = false;
    setTimeout(() => this.router.navigate(['/ForfaitGaz']), 2000);
  }

  goBack(): void {
    this.router.navigate(['/ForfaitGaz']);
  }

  trackByFn(index: number, item: any): any {
    return item.id || index;
  }
}
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ForfaitInternetService } from '../../../shared/services/forfait-internet/forfait-internet-service.service';
import { TypeForfaitInternetService } from '../../../shared/services/type-forfait-internet/type-forfait-internet-service.service';
import { ForfaitInternetDTO, RoamingRegionInternet, Technology, TypeDebit,  } from '../../../shared/models/Forfait-internet/forfait-internet.model';
import { TypeForfaitInternetDTO } from '../../../shared/models/type-forfait-internet/type-forfait-internet';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-forfait-internet',
  standalone: true,
  templateUrl: './update-forfait-internet.component.html',
  styleUrl: './update-forfait-internet.component.css',
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class UpdateForfaitInternetComponent implements OnInit {
  forfait: ForfaitInternetDTO | null = null;
  typeForfait: TypeForfaitInternetDTO[] = [];
  technologies = Object.values(Technology);
  roamingRegions = Object.values(RoamingRegionInternet);
  typeDebits = Object.values(TypeDebit);
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private forfaitService: ForfaitInternetService,
    private typeForfaitInternetService: TypeForfaitInternetService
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
        this.errorMessage = 'Erreur lors du chargement du forfait';
        this.isLoading = false;
        console.error(err);
        setTimeout(() => this.router.navigate(['/ForfaitInternet']), 3000);
      }
    });
  }

  loadTypesForfait(): void {
    this.typeForfaitInternetService.getAllTypeForfaits().subscribe({
      next: (data) => {
        this.typeForfait = data;
      },
      error: (err) => {
        console.error('Erreur chargement types de forfaits', err);
      }
    });
  }

  onSubmit(): void {
    if (!this.forfait) return;

    this.isLoading = true;
    this.forfaitService.updateForfait(this.forfait.id, this.forfait).subscribe({
      next: () => {
        this.router.navigate(['/ForfaitInternet']);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la mise à jour';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  handleInvalidId(): void {
    this.errorMessage = 'ID du forfait invalide ou manquant';
    this.isLoading = false;
    setTimeout(() => this.router.navigate(['/ForfaitInternet']), 2000);
  }

  goBack(): void {
    this.router.navigate(['/ForfaitInternet']);
  }
}

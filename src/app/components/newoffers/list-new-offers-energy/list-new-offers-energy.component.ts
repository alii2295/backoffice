import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EnergyComparisonResult, NewElectricityOffer, NewGazOffer } from '../../../shared/models/nouvellesForfaits/EnergieComparison-result.model';
import { EnergyOfferComparisonService } from '../../../shared/services/comparaison/energieComparaison/energie-comparaison.service';

@Component({
  selector: 'app-list-new-offers-energy',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,
  ],
  templateUrl: './list-new-offers-energy.component.html',
  styleUrls: ['./list-new-offers-energy.component.css']
})
export class ListNewOffersEnergyComponent {
  hiddenOffers: Set<string> = new Set();
  selectedOffer: any = null;
  showDeleteConfirmation = false;
  showDeleteSuccess = false;
  successMessage: string | null = null;

  isLoading = false;
  comparisonResult: EnergyComparisonResult | null = null;
  loading = false;
  error: string | null = null;
  lastUpdate: Date | null = null;
  showLoadingMessage = false;

  constructor(
    private router: Router,
    private energyOfferService: EnergyOfferComparisonService
  ) { }

  ngOnInit(): void {
    this.loadComparison();
  }

  refreshOffers() {
    this.isLoading = true;
    this.error = null;
    this.showLoadingMessage = true;
    
    this.energyOfferService.triggerScrapingAndRefresh().subscribe({
      next: (data) => {
        this.comparisonResult = data;
        this.lastUpdate = data.timestamp;
        this.isLoading = false;
        this.showLoadingMessage = false;
      },
      error: (err) => {
        this.showError(err.message);
        this.isLoading = false;
        this.showLoadingMessage = false;
        this.loadComparison();
      }
    });
  }

  private showError(message: string): void {
    this.error = message;
    setTimeout(() => this.error = null, 5000);
  }

  editElectricityOffer(offer: NewElectricityOffer): void {
    this.router.navigate(['/add-forfait-electricite'], {
      state: {
        prefillData: {
          name: offer.nomOffre,
          provider: offer.fournisseur,
          promotion: offer.promotion,
          description: offer.description,
          prixKWh: offer.prixKWh

        }
      }
    });
  }

  editGazOffer(offer: NewGazOffer): void {
    this.router.navigate(['/add-forfait-gaz'], {
      state: {
        prefillData: {
          name: offer.nomOffre,
          provider: offer.fournisseur,
          promotion: offer.promotion,
          description: offer.description,
          biogazPercent: offer.biogazPercent,
          prixKWh: offer.prixKWh
        }
      }
    });
  }

  deleteElectricityOffer(offer: NewElectricityOffer): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette offre électricité?')) {
      this.energyOfferService.deleteElectricityOffer(offer).subscribe({
        next: () => {
          this.showSuccess('Offre électricité supprimée avec succès');
          this.loadComparison();
        },
        error: (err) => {
          this.showError(err.message || 'Erreur lors de la suppression');
        }
      });
    }
  }

  deleteGazOffer(offer: NewGazOffer): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette offre gaz?')) {
      this.energyOfferService.deleteGazOffer(offer).subscribe({
        next: () => {
          this.showSuccess('Offre gaz supprimée avec succès');
          this.loadComparison();
        },
        error: (err) => {
          this.showError(err.message || 'Erreur lors de la suppression');
        }
      });
    }
  }

  private showSuccess(message: string): void {
    this.successMessage = message;
    setTimeout(() => this.successMessage = null, 3000);
  }

  hideOffer(offer: NewElectricityOffer | NewGazOffer): void {
    const offerId = this.generateOfferId(offer);
    this.hiddenOffers.add(offerId);
  }

  private generateOfferId(offer: NewElectricityOffer | NewGazOffer): string {
    return `${offer.nomOffre}-${offer.fournisseur}`.toLowerCase();
  }

  loadComparison(): void {
    this.loading = true;
    this.error = null;
    
    this.energyOfferService.compareEnergyOffers().subscribe({
      next: (result: EnergyComparisonResult) => {
        this.comparisonResult = result;
        this.lastUpdate = result.timestamp;
        this.loading = false;
      },
      error: (err: Error) => {
        this.showError(err.message || 'Erreur lors du chargement des offres');
        this.loading = false;
      }
    });
  }
}
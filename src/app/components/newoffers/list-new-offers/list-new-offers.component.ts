import { Component } from '@angular/core';
import { ComparisonResult, NewInternetOffer, NewMobileOffer } from '../../../shared/models/nouvellesForfaits/TelecomComparison-result.model';
import { OfferComparisonService } from '../../../shared/services/comparaison/TelecomComparison/offer-comparison.service';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-list-new-offers',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    HttpClientModule,
    RouterModule,

  ],
  templateUrl: './list-new-offers.component.html',
  styleUrls: ['./list-new-offers.component.css']
})
export class ListNewOffersComponent {
  hiddenOffers: Set<string> = new Set();
      selectedOffer: any = null;
      showDeleteConfirmation = false;
      showDeleteSuccess = false;
      successMessage: string | null = null;


  isLoading = false;
  comparisonResult: ComparisonResult | null = null;
  loading = false;
  error: string | null = null;
  lastUpdate: Date | null = null;
  showLoadingMessage = false;

  constructor(    private router: Router  ,
private offerService: OfferComparisonService) { }

  ngOnInit(): void {
    this.loadComparison();
  }

  
  refreshOffers() {
    this.isLoading = true;
    this.error = null;
    this.showLoadingMessage = true;
    
    this.offerService.triggerScrapingAndRefresh().subscribe({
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

editOfferInternet(offer: NewInternetOffer): void {
 this.router.navigate(['/add-forfait-internet'], {
  state: {
   prefillData: {
    name: offer.nomOffre,
    operator: offer.operateur,
    basePrice: offer.prix,
    Technologies: offer.typeConnexion
   }
  }
 });
}
deleteOffer(offer: NewInternetOffer | NewMobileOffer): void {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette offre?')) {
    const deleteObservable = 'dataGo' in offer 
      ? this.offerService.deleteMobileOffer(offer as NewMobileOffer)
      : this.offerService.deleteInternetOffer(offer as NewInternetOffer);

    deleteObservable.subscribe({
      next: () => {
        // Recharger les offres après suppression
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

editOffermobile(offer: NewMobileOffer): void {
  // Stocker les données de l'offre dans un service ou les passer via l'URL
  this.router.navigate(['/add-forfait-mobile'], {
    state: {
      prefillData: {
        name: offer.nomOffre,
        operator: offer.operateur,
        basePrice: offer.prix,
        internet: offer.dataGo
      }
    }
  });
}

hideOffer(offer: NewInternetOffer | NewMobileOffer): void {
  const offerId = this.generateOfferId(offer);
  this.hiddenOffers.add(offerId);
}

private generateOfferId(offer: NewInternetOffer | NewMobileOffer): string {
  // Crée un identifiant unique basé sur les propriétés de l'offre
  return `${offer.nomOffre}-${offer.operateur}-${offer.prix}`.toLowerCase();
}

// Modifiez la méthode loadComparison pour réinitialiser les offres masquées si nécessaire
loadComparison(): void {
  this.loading = true;
  this.error = null;
  // this.hiddenOffers.clear(); // Décommentez si vous voulez réafficher toutes les offres après rechargement
  
  this.offerService.compareOffers().subscribe({
    next: (result: ComparisonResult) => {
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

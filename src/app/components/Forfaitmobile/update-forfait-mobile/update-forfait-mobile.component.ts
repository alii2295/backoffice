import { Component, OnInit } from '@angular/core';
import { ForfaitMobile, NetworkType, RoamingRegion, TypeDebit } from '../../../shared/models/Forfait-mobile/forfait-mobile.model';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ForfaitMobileService } from '../../../shared/services/forfait-mobile/forfait-mobile.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';

@Component({
  selector: 'app-update-forfait-mobile',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule], 
  templateUrl: './update-forfait-mobile.component.html',
  styleUrl: './update-forfait-mobile.component.css'
})
export class UpdateForfaitMobileComponent implements OnInit{
  forfait: ForfaitMobile | null = null;
  typeDebitValues = Object.values(TypeDebit);
  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private forfaitService: ForfaitMobileService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      console.log('ID reçu:', id); // Debug
      if (id && !isNaN(+id)) {
        this.loadForfait(+id);
      } else {
        this.handleInvalidId();
      }
    });
  }

  loadForfait(id: number): void {
    this.isLoading = true;
    this.forfaitService.getForfaitById(id).subscribe({
      next: (data) => {
        this.forfait = data;
        this.isLoading = false;
        console.log('Forfait chargé:', data); // Debug
      },
      error: (err) => {
        console.error('Erreur de chargement:', err);
        this.errorMessage = 'Erreur lors du chargement du forfait';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/ForfaitMobile']), 3000);
      }
    });
  }

  handleInvalidId(): void {
    this.errorMessage = 'ID du forfait invalide ou non fourni';
    this.isLoading = false;
    console.error(this.errorMessage);
    setTimeout(() => this.router.navigate(['/ForfaitMobile']), 2000);
  }

  onSubmit(): void {
    if (!this.forfait) return;

    this.isLoading = true;
    this.forfaitService.updateForfait(this.forfait.id, this.forfait).subscribe({
      next: () => {
        this.router.navigate(['/ForfaitMobile']);
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors de la mise à jour';
        this.isLoading = false;
        console.error('Erreur de mise à jour:', err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/ForfaitMobile']);
  }
}
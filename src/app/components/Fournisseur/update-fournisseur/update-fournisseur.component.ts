import { Component } from '@angular/core';
import { FournisseurService } from '../../../shared/services/fournisseur/fournisseur.service';
import { Fournisseur } from '../../../shared/models/Fournisseur/fournisseur.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-fournisseur',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './update-fournisseur.component.html',
  styleUrl: './update-fournisseur.component.css'
})
export class UpdateFournisseurComponent {
  selectedFournisseur: Fournisseur | null = null;
  fournisseurForm: FormGroup;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private fournisseurService: FournisseurService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.fournisseurForm = this.fb.group({
      fournisseurName: ['', [Validators.required]],
      logoFournisseur: ['', [Validators.required]],
      urlDuSite: ['', [Validators.required]],
      forfaitGazIds: [[]],
      forfaitElectriciteIds: [[]]
    });
  }

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loadFournisseur(id);
  }

  loadFournisseur(id: number): void {
    this.isLoading = true;
    this.fournisseurService.getFournisseurById(id).subscribe({
      next: (data) => {
        this.selectedFournisseur = data;
        this.fournisseurForm.patchValue({
          fournisseurName: data.fournisseurName,
          logoFournisseur: data.logoFournisseur,
          urlDuSite: data.urlDuSite,
          forfaitGazIds: data.forfaitGazIds,
          forfaitElectriciteIds: data.forfaitElectriciteIds
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement du fournisseur';
        console.error('Erreur de chargement:', err);
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/fournisseurs']), 3000);
      }
    });
  }

  onSubmit(): void {
    if (this.fournisseurForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs correctement.';
      return;
    }

    if (this.selectedFournisseur) {
      this.isLoading = true;

      const updatedFournisseur = {
        ...this.selectedFournisseur,
        ...this.fournisseurForm.value
      };
      this.fournisseurService.updateFournisseur(this.selectedFournisseur.idFournisseur, updatedFournisseur).subscribe({
        next: () => {
          this.router.navigate(['/fournisseurs']);
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la mise à jour du fournisseur';
          this.isLoading = false;
          console.error('Erreur de mise à jour:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/fournisseurs']);
  }
}

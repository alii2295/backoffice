import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FournisseurService } from '../../../shared/services/fournisseur/fournisseur.service';
import { Fournisseur } from '../../../shared/models/Fournisseur/fournisseur.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-fournisseur',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-fournisseur.component.html',
  styleUrl: './add-fournisseur.component.css'
})
export class AddFournisseurComponent {
  fournisseurForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private fournisseurService: FournisseurService,
    private router: Router
  ) {
    this.fournisseurForm = this.fb.group({
      fournisseurName: ['', Validators.required],
      logoFournisseur: ['', Validators.required],
      urlDuSite: ['', Validators.required]
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.fournisseurForm.invalid) {
      return;
    }

    const newFournisseur: Fournisseur = {
      idFournisseur: 0, // Id généralement géré côté backend
      fournisseurName: this.fournisseurForm.value.fournisseurName,
      logoFournisseur: this.fournisseurForm.value.logoFournisseur,
      urlDuSite: this.fournisseurForm.value.urlDuSite,
      forfaitGazIds: [],           // Champs obligatoires du modèle
      forfaitElectriciteIds: []
    };
    this.fournisseurService.createFournisseur(newFournisseur).subscribe({
      next: () => {
        Swal.fire({
          title: 'Succès!',
          text: 'Fournisseur ajouté avec succès !',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then(() => {
          this.router.navigate(['/fournisseur']);
        });
      },
      error: (err) => {
        Swal.fire({
          title: 'Erreur',
          text: 'Erreur lors de l\'ajout : ' + err.message,
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    });
  }
}
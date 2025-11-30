import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-operateur',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-operateur.component.html',
  styleUrl: './add-operateur.component.css'
})
export class AddOperateurComponent {
  operatorForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private operatorService: OperateurService,
    private router: Router
  ) {
    this.operatorForm = this.fb.group({
      operateurName: ['', Validators.required],
      logoOperator: ['', Validators.required],
    });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.operatorForm.invalid) {
      Swal.fire({
        title: 'Formulaire invalide',
        text: 'Veuillez remplir tous les champs obligatoires',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      return;
    }

    this.operatorService.createOperator({
      ...this.operatorForm.value,
      forfaitInternetIds: [],
      forfaitMobileIds: []
    }).subscribe({
      next: () => {
        Swal.fire({
          title: 'Succès!',
          text: 'Opérateur ajouté avec succès !',
          icon: 'success',
          confirmButtonText: 'OK'
        }).then((result) => {
          if (result.isConfirmed) {
            this.router.navigate(['/operateur']);
          }
        });
      },
      error: (err) => {
        Swal.fire({
          title: 'Erreur',
          text: 'Erreur lors de l\'ajout : ' + (err.error?.message || err.message),
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    });
  }
}
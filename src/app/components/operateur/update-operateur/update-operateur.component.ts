import { Component } from '@angular/core';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';
import { Operator } from '../../../shared/models/operateur/operator.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-operateur',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './update-operateur.component.html',
  styleUrl: './update-operateur.component.css'
})
export class UpdateOperateurComponent {
  selectedOperator: Operator | null = null;
  operatorForm: FormGroup;
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private operateurService: OperateurService,
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.operatorForm = this.fb.group({
      operateurName: ['', [Validators.required]],
      logoOperator: ['', [Validators.required]],
      urlDuSite: ['', [Validators.required]],
      forfaitInternetIds: [[]],
      forfaitMobileIds: [[]]
    });
  }

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.loadOperator(id);
  }

  loadOperator(id: number): void {
    this.isLoading = true;
    this.operateurService.getOperatorById(id).subscribe({
      next: (data) => {
        this.selectedOperator = data;
        this.operatorForm.patchValue({
          operateurName: data.operateurName,
          logoOperator: data.logoOperator,
          urlDuSite: data.urlDuSite, // ⚡️ Ajout du champ
          forfaitInternetIds: data.forfaitInternetIds,
          forfaitMobileIds: data.forfaitMobileIds
        });
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erreur lors du chargement de l\'opérateur';
        console.error('Erreur de chargement:', err);
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/Operateurs']), 3000);
      }
    });
  }

  onSubmit(): void {
    if (this.operatorForm.invalid) {
      this.errorMessage = 'Veuillez remplir tous les champs correctement.';
      return;
    }

    if (this.selectedOperator) {
      this.isLoading = true;

      const updatedOperator = {
        ...this.selectedOperator,
        ...this.operatorForm.value
      };
      this.operateurService.updateOperator(this.selectedOperator.idOperateur, updatedOperator).subscribe({
        next: () => {
          this.router.navigate(['/Operateurs']);
        },
        error: (err) => {
          this.errorMessage = 'Erreur lors de la mise à jour de l\'opérateur';
          this.isLoading = false;
          console.error('Erreur de mise à jour:', err);
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/Operateurs']);
  }
}

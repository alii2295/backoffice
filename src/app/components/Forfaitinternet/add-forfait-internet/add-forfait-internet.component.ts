import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';
import { Router } from '@angular/router';
import { Operator } from '../../../shared/models/operateur/operator.model';
import { Technology, TypeDebit, RoamingRegionInternet } from '../../../shared/models/Forfait-internet/forfait-internet.model';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TypeForfaitInternetDTO } from '../../../shared/models/type-forfait-internet/type-forfait-internet';
import { ForfaitInternetService } from '../../../shared/services/forfait-internet/forfait-internet-service.service';
import { TypeForfaitInternetService } from '../../../shared/services/type-forfait-internet/type-forfait-internet-service.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-forfait-internet',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-forfait-internet.component.html',
  styleUrls: ['./add-forfait-internet.component.css']
})
export class AddForfaitInternetComponent implements OnInit {
  forfaitForm: FormGroup;
  operators: Operator[] = [];
  typesForfait: TypeForfaitInternetDTO[] = [];
  technologies = Object.values(Technology);
  roamingRegions = Object.values(RoamingRegionInternet);
  typeDebits = Object.values(TypeDebit);
  selectedTechnologies: Technology[] = [];
  selectedRoamingRegions: RoamingRegionInternet[] = [];
  selectedTypesForfait: number[] = [];
  prefillData: any;

  constructor(
    private fb: FormBuilder,
    private forfaitService: ForfaitInternetService,
    private operateurService: OperateurService,
    private typeForfaitService: TypeForfaitInternetService,
    public router: Router
  ) {
    const navigation = this.router.getCurrentNavigation();
    this.prefillData = navigation?.extras.state as { prefillData: any };
    this.forfaitForm = this.fb.group({
      name: ['', Validators.required],
      operatorId: [null, Validators.required],
      basePrice: [0, [Validators.required, Validators.min(0)]],
      isWithPromotion: [false],
      offerPrice: [0, Validators.min(0)],
      offerDurationMonths: [0],
      typeDebit: [TypeDebit.MEDIUM_SPEED, Validators.required],
      debit: [0, [Validators.required, Validators.min(0)]],
      debitDownload: [0, Validators.min(0)],
      debitUpload: [0, Validators.min(0)],
      isWithTV: [false],
      nbChaineTV: [0],
      isWithEngagement: [false],
      engagementDuration: [0],
      isWithPhone: [false],
      callLimitHours: [0],
      isRoamingIncluded: [false],
      internetLimitGB: [0],
      isRoamingCallUnlimited: [false],
      roamingCallLimitHours: [0],
      isWithRepeater: [false],
      nbrRepeaters: [0],
      additionalHosts: [0],
      activationCost: [0, Validators.min(0)],
      terminationCost: [0, Validators.min(0)],
      terminationRefund: [0, Validators.min(0)],
      linkOffer: [''],
      summary: [''],
      visibility: [true]
    });
  }

  ngOnInit(): void {
    this.loadOperators();
    this.loadTypesForfait();
    this.setupConditionalValidators();
    // Prefill form after initialization and data loading
    if (this.prefillData) {
      this.prefillForm(this.prefillData);
    }
  }

  private setupConditionalValidators(): void {
    // Promotion validators
    this.forfaitForm.get('isWithPromotion')?.valueChanges.subscribe((isPromo) => {
      if (isPromo) {
        this.forfaitForm.get('offerPrice')?.setValidators([Validators.required, Validators.min(0)]);
        this.forfaitForm.get('offerDurationMonths')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.forfaitForm.get('offerPrice')?.clearValidators();
        this.forfaitForm.get('offerDurationMonths')?.clearValidators();
      }
      this.forfaitForm.get('offerPrice')?.updateValueAndValidity();
      this.forfaitForm.get('offerDurationMonths')?.updateValueAndValidity();
    });
    // TV validators
    this.forfaitForm.get('isWithTV')?.valueChanges.subscribe((withTV) => {
      if (withTV) {
        this.forfaitForm.get('nbChaineTV')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.forfaitForm.get('nbChaineTV')?.clearValidators();
      }
      this.forfaitForm.get('nbChaineTV')?.updateValueAndValidity();
    });
    // Engagement validators
    this.forfaitForm.get('isWithEngagement')?.valueChanges.subscribe((withEngagement) => {
      if (withEngagement) {
        this.forfaitForm.get('engagementDuration')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.forfaitForm.get('engagementDuration')?.clearValidators();
      }
      this.forfaitForm.get('engagementDuration')?.updateValueAndValidity();
    });
    // Phone validators
    this.forfaitForm.get('isWithPhone')?.valueChanges.subscribe((withPhone) => {
      if (withPhone) {
        this.forfaitForm.get('callLimitHours')?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        this.forfaitForm.get('callLimitHours')?.clearValidators();
      }
      this.forfaitForm.get('callLimitHours')?.updateValueAndValidity();
    });
    // Roaming call validators
    this.forfaitForm.get('isRoamingCallUnlimited')?.valueChanges.subscribe((isUnlimited) => {
      if (!isUnlimited && this.forfaitForm.get('isRoamingIncluded')?.value) {
        this.forfaitForm.get('roamingCallLimitHours')?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        this.forfaitForm.get('roamingCallLimitHours')?.clearValidators();
      }
      this.forfaitForm.get('roamingCallLimitHours')?.updateValueAndValidity();
    });
    // Repeater validators
    this.forfaitForm.get('isWithRepeater')?.valueChanges.subscribe((withRepeater) => {
      if (withRepeater) {
        this.forfaitForm.get('nbrRepeaters')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.forfaitForm.get('nbrRepeaters')?.clearValidators();
      }
      this.forfaitForm.get('nbrRepeaters')?.updateValueAndValidity();
    });
  }

  loadOperators(): void {
    this.operateurService.getAllOperators().subscribe({
      next: (data) => {
        this.operators = data;
        // After operators are loaded, check if we need to prefill operatorId
        if (this.prefillData?.prefillData?.operator) {
          const matchingOperator = this.operators.find(op =>
            op.operateurName.toLowerCase() === this.prefillData.prefillData.operator.toLowerCase()
          );
          if (matchingOperator) {
            this.forfaitForm.patchValue({
              operatorId: matchingOperator.idOperateur
            });
          }
        }
      },
      error: (err) => {
        console.error('Erreur chargement opérateurs', err);
        Swal.fire({
          title: 'Erreur',
          text: 'Erreur lors du chargement des opérateurs',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    });
  }

  loadTypesForfait(): void {
    this.typeForfaitService.getAllTypeForfaits().subscribe({
      next: (data) => this.typesForfait = data,
      error: (err) => {
        console.error('Erreur chargement types', err);
        Swal.fire({
          title: 'Erreur',
          text: 'Erreur lors du chargement des types de forfait',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    });
  }

  toggleTechnology(tech: Technology): void {
    const index = this.selectedTechnologies.indexOf(tech);
    if (index >= 0) {
      this.selectedTechnologies.splice(index, 1);
    } else {
      this.selectedTechnologies.push(tech);
    }
  }

  toggleRoamingRegion(region: RoamingRegionInternet): void {
    const index = this.selectedRoamingRegions.indexOf(region);
    if (index >= 0) {
      this.selectedRoamingRegions.splice(index, 1);
    } else {
      this.selectedRoamingRegions.push(region);
    }
  }

  toggleTypeForfait(id: number): void {
    const index = this.selectedTypesForfait.indexOf(id);
    if (index >= 0) {
      this.selectedTypesForfait.splice(index, 1);
    } else {
      this.selectedTypesForfait.push(id);
    }
  }

  onSubmit(): void {
    if (this.forfaitForm.valid) {
      const formData = {
        ...this.forfaitForm.value,
        technologies: this.selectedTechnologies,
        roamingRegions: this.selectedRoamingRegions,
        typesForfait: this.selectedTypesForfait
      };

      this.forfaitService.createForfait(formData).subscribe({
        next: () => {
          Swal.fire({
            title: 'Succès!',
            text: 'Forfait créé avec succès!',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then((result) => {
            if (result.isConfirmed) {
              this.router.navigate(['/ForfaitInternet']);
            }
          });
        },
        error: (err) => {
          console.error('Erreur:', err);
          Swal.fire({
            title: 'Erreur',
            text: `Erreur: ${err.status} - ${err.message}`,
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      });
    }
  }

  private prefillForm(data: any): void {
    if (!this.forfaitForm) return;
    this.forfaitForm.patchValue({
      name: data.prefillData?.name || '',
      basePrice: data.prefillData?.basePrice || 0,
      operator: data.prefillData?.operator || '',
      // Add other fields as needed
    });
  }
}
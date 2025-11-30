import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ForfaitMobileService } from '../../../shared/services/forfait-mobile/forfait-mobile.service';
import { OperateurService } from '../../../shared/services/operateur/operateur.service';
import { TypeForfaitMobileService } from '../../../shared/services/type-forfait-mobile/type-forfait-mobile.service';
import { Router } from '@angular/router';
import { Operator } from '../../../shared/models/operateur/operator.model';
import { NetworkType, RoamingRegion, TypeDebit } from '../../../shared/models/Forfait-mobile/forfait-mobile.model';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TypeForfaitMobile } from '../../../shared/models/type-forfait-mobile/type-forfait-mobile';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-forfait-mobile',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-forfait-mobile.component.html',
  styleUrls: ['./add-forfait-mobile.component.css']
})
export class AddForfaitMobileComponent implements OnInit {
  forfaitForm: FormGroup;
  operators: Operator[] = [];
  typesForfait: TypeForfaitMobile[] = [];
  networkTypes = Object.values(NetworkType);
  roamingRegions = Object.values(RoamingRegion);
  typeDebits = Object.values(TypeDebit);
  selectedRoamingRegions: RoamingRegion[] = [];
  selectedTypesForfait: number[] = [];
  prefillData: any;

  constructor(
    private fb: FormBuilder,
    private forfaitService: ForfaitMobileService,
    private operateurService: OperateurService,
    private typeForfaitService: TypeForfaitMobileService,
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
      typeDebit: ['GO', Validators.required],
      internet: [0, [Validators.required, Validators.min(0)]],
      is5G: [false],
      isUnlimitedCalls: [false],
      callLimit: [0],
      isUnlimitedSMS: [false],
      smsLimit: [0],
      isUnlimitedMMS: [false],
      mmsLimit: [0],
      simPrice: [0, Validators.min(0)],
      isWithTV: [false],
      nbChaineTV: [0],
      isWithEngagement: [false],
      engagementDuration: [0],
      isBlockable: [false],
      multiSimOption: [false],
      linkOffer: [''],
      summary: [''],
      visibility: [true],
      networkType: ['_4G', Validators.required],
      isRoamingIncluded: [false],
      roamingData: [0],
      isRoamingCallUnlimited: [false],
      roamingCallLimit: [0],
      isRoamingSmsUnlimited: [false],
      roamingSmsLimit: [0],
      reducedSpeedAfterLimit: [0]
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
    // Call limit validators
    this.forfaitForm.get('isUnlimitedCalls')?.valueChanges.subscribe((isUnlimited) => {
      if (!isUnlimited) {
        this.forfaitForm.get('callLimit')?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        this.forfaitForm.get('callLimit')?.clearValidators();
      }
      this.forfaitForm.get('callLimit')?.updateValueAndValidity();
    });
    // SMS limit validators
    this.forfaitForm.get('isUnlimitedSMS')?.valueChanges.subscribe((isUnlimited) => {
      if (!isUnlimited) {
        this.forfaitForm.get('smsLimit')?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        this.forfaitForm.get('smsLimit')?.clearValidators();
      }
      this.forfaitForm.get('smsLimit')?.updateValueAndValidity();
    });
    // MMS limit validators
    this.forfaitForm.get('isUnlimitedMMS')?.valueChanges.subscribe((isUnlimited) => {
      if (!isUnlimited) {
        this.forfaitForm.get('mmsLimit')?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        this.forfaitForm.get('mmsLimit')?.clearValidators();
      }
      this.forfaitForm.get('mmsLimit')?.updateValueAndValidity();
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

  toggleRoamingRegion(region: RoamingRegion): void {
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
        selectedTypesForfait: this.selectedTypesForfait
      };
      
      this.forfaitService.createForfait(formData).subscribe({
        next: () => {
          Swal.fire({
            title: 'Succès!',
            text: 'Forfait mobile créé avec succès!',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then((result) => {
            if (result.isConfirmed) {
              this.router.navigate(['/ForfaitMobile']);
            }
          });
        },
        error: (err) => {
          console.error('Erreur:', err);
          Swal.fire({
            title: 'Erreur',
            text: `Erreur lors de la création du forfait: ${err.error?.message || err.message}`,
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      });
    } else {
      Swal.fire({
        title: 'Formulaire invalide',
        text: 'Veuillez corriger les erreurs dans le formulaire',
        icon: 'warning',
        confirmButtonText: 'OK'
      });
      this.forfaitForm.markAllAsTouched();
    }
  }

  private prefillForm(data: any): void {
    if (!this.forfaitForm) return;
    this.forfaitForm.patchValue({
      name: data.prefillData?.name || '',
      basePrice: data.prefillData?.basePrice || 0,
      internet: data.prefillData?.internet || 0
    });
  }
}
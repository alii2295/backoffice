import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FournisseurService } from '../../../shared/services/fournisseur/fournisseur.service';
import { 
  OptionTarifaireElectricite, 
  OrigineElectricite, 
  ServiceInclus, 
  TypeTarif,
  ForfaitElectriciteDTO
} from '../../../shared/models/Forfait-electricite/forfait-electricite.model';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ForfaitElectriciteService } from '../../../shared/services/forfait-electricite/forfait-electricite-service.service';
import { TypeForfaitElectriciteService } from '../../../shared/services/type-forfait-electricite/type-forfait-electricite-service.service';
import { TypeForfaitElectriciteDTO } from '../../../shared/models/type-forfait-electricite/type-forfait-electricite.model';
import { Fournisseur } from '../../../shared/models/Fournisseur/fournisseur.model';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-add-forfait-electricite',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './add-forfait-electricite.component.html',
  styleUrls: ['./add-forfait-electricite.component.css']
})
export class AddForfaitElectriciteComponent implements OnInit {
  forfaitForm: FormGroup;
  fournisseurs: Fournisseur[] = [];
  typesForfait: TypeForfaitElectriciteDTO[] = [];
  optionsTarifaires = Object.values(OptionTarifaireElectricite);
  originesElectricite = Object.values(OrigineElectricite);
  servicesInclus = Object.values(ServiceInclus);
  typeTarifs = Object.values(TypeTarif);
  selectedServices: ServiceInclus[] = [];
  selectedTypesForfait: number[] = [];
  prefillData: any;

  constructor(
    private fb: FormBuilder,
    private forfaitService: ForfaitElectriciteService,
    private fournisseurService: FournisseurService,
    private typeForfaitService: TypeForfaitElectriciteService,
    public router: Router
  ) {
    const navigation = this.router.getCurrentNavigation();
    this.prefillData = navigation?.extras.state as { prefillData: any };
    this.forfaitForm = this.fb.group({
      nomForfait: ['', Validators.required],
      fournisseurId: [null, Validators.required],
      typeTarif: [TypeTarif.TARIF_FIXE, Validators.required],
      puissanceCompteur: [6, [Validators.required, Validators.min(3)]],
      prixKWh: [0.15, [Validators.required, Validators.min(0)]],
      prixAbonnementMensuel: [0, [Validators.required, Validators.min(0)]],
      optionTarifaire: [OptionTarifaireElectricite.OPTION_VERTE],
      estEngagement: [false],
      dureeEngagement: [0],
      estIndexe: [false],
      indiceIndexation: [0],
      origineElectricite: [OrigineElectricite.MIXTE],
      isPromotionActive: [false],
      prixKWhPromotionnel: [0],
      promotionDurationMonths: [0],
      summary: [''],
      visibility: [true]
    });
  }

  ngOnInit(): void {
    this.loadFournisseurs();
    this.loadTypesForfait();
    this.setupConditionalValidators();
    
    if (this.prefillData) {
      this.prefillForm(this.prefillData);
    }
  }

  private setupConditionalValidators(): void {
    // Engagement validators
    this.forfaitForm.get('estEngagement')?.valueChanges.subscribe((withEngagement) => {
      if (withEngagement) {
        this.forfaitForm.get('dureeEngagement')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.forfaitForm.get('dureeEngagement')?.clearValidators();
      }
      this.forfaitForm.get('dureeEngagement')?.updateValueAndValidity();
    });

    // Indexation validators
    this.forfaitForm.get('estIndexe')?.valueChanges.subscribe((isIndexed) => {
      if (isIndexed) {
        this.forfaitForm.get('indiceIndexation')?.setValidators([Validators.required, Validators.min(0)]);
      } else {
        this.forfaitForm.get('indiceIndexation')?.clearValidators();
      }
      this.forfaitForm.get('indiceIndexation')?.updateValueAndValidity();
    });

    // Promotion validators
    this.forfaitForm.get('isPromotionActive')?.valueChanges.subscribe((isPromo) => {
      if (isPromo) {
        this.forfaitForm.get('prixKWhPromotionnel')?.setValidators([Validators.required, Validators.min(0)]);
        this.forfaitForm.get('promotionDurationMonths')?.setValidators([Validators.required, Validators.min(1)]);
      } else {
        this.forfaitForm.get('prixKWhPromotionnel')?.clearValidators();
        this.forfaitForm.get('promotionDurationMonths')?.clearValidators();
      }
      this.forfaitForm.get('prixKWhPromotionnel')?.updateValueAndValidity();
      this.forfaitForm.get('promotionDurationMonths')?.updateValueAndValidity();
    });
  }

  loadFournisseurs(): void {
    this.fournisseurService.getAllFournisseurs().subscribe({
      next: (data) => this.fournisseurs = data,
      error: (err) => {
        console.error('Erreur chargement fournisseurs', err);
        Swal.fire({
          title: 'Erreur',
          text: 'Erreur lors du chargement des fournisseurs',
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

  toggleService(service: ServiceInclus): void {
    const index = this.selectedServices.indexOf(service);
    if (index >= 0) {
      this.selectedServices.splice(index, 1);
    } else {
      this.selectedServices.push(service);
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
      const formData: ForfaitElectriciteDTO = {
        ...this.forfaitForm.value,
        servicesInclus: this.selectedServices,
        typesForfait: this.typesForfait.filter(type => this.selectedTypesForfait.includes(type.id))
      };

      this.forfaitService.createForfait(formData).subscribe({
        next: () => {
          Swal.fire({
            title: 'Succès!',
            text: 'Forfait électricité créé avec succès!',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then((result) => {
            if (result.isConfirmed) {
              this.router.navigate(['/ForfaitElectricite']);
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
      nomForfait: data.prefillData?.nomForfait || '',
      prixKWh: data.prefillData?.prixKWh || 0.15,
      fournisseurId: data.prefillData?.fournisseurId || null,
      // Add other fields as needed
    });

    // Prefill selected services if needed
    if (data.prefillData?.servicesInclus) {
      this.selectedServices = data.prefillData.servicesInclus;
    }

    // Prefill selected types if needed
    if (data.prefillData?.typesForfait) {
      this.selectedTypesForfait = data.prefillData.typesForfait.map((t: any) => t.id);
    }
  }
}
import { TypeForfaitElectriciteDTO } from "../type-forfait-electricite/type-forfait-electricite.model";

export enum OptionTarifaireElectricite {
  OPTION_VERTE = 'OPTION_VERTE',
  OPTION_DUALE = 'OPTION_DUALE',
  OPTION_JEUNE = 'OPTION_JEUNE',
  OPTION_SENIOR = 'OPTION_SENIOR',
  OPTION_ECONOMIQUE = 'OPTION_ECONOMIQUE',
  OPTION_PREMIUM = 'OPTION_PREMIUM',
  OPTION_SOLIDAIRE = 'OPTION_SOLIDAIRE',
  HEURES_PLEINES_HEURES_CREUSES = 'HEURES_PLEINES_HEURES_CREUSES'
}

export enum OrigineElectricite {
  RENOUVELABLE = 'RENOUVELABLE',
  NON_RENOUVELABLE = 'NON_RENOUVELABLE',
  MIXTE = 'MIXTE'
}

export enum ServiceInclus {
  DEPANNAGE_24_7 = 'DEPANNAGE_24_7',
  CONTROLE_ANNUEL_INSTALLATION = 'CONTROLE_ANNUEL_INSTALLATION',
  MISE_EN_SERVICE = 'MISE_EN_SERVICE',
  RELEVE_COMPTEUR = 'RELEVE_COMPTEUR',
  DETECTION_FUITES = 'DETECTION_FUITES',
  CONSEIL_ECONOMIE_ENERGIE = 'CONSEIL_ECONOMIE_ENERGIE',
  CHANGEMENT_FOURNISSEUR = 'CHANGEMENT_FOURNISSEUR',
  FACTURATION_ELECTRONIQUE = 'FACTURATION_ELECTRONIQUE',
  PAIEMENT_ECHELONNE = 'PAIEMENT_ECHELONNE',
  GARANTIE_INTERVENTION = 'GARANTIE_INTERVENTION',
  MAINTENANCE_PREVENTIVE = 'MAINTENANCE_PREVENTIVE',
  REMPLACEMENT_EQUIPEMENT = 'REMPLACEMENT_EQUIPEMENT',
  DEMENAGEMENT = 'DEMENAGEMENT',
  PROTECTION_JURIDIQUE = 'PROTECTION_JURIDIQUE',
  NOTIFICATION_CONSOMMATION = 'NOTIFICATION_CONSOMMATION'
}

export enum TypeTarif {
  TARIF_FIXE = 'TARIF_FIXE',
  TARIF_INDEXE = 'TARIF_INDEXE',
  TARIF_REGLEMENTE = 'TARIF_REGLEMENTE',
  TARIF_DYNAMIQUE = 'TARIF_DYNAMIQUE'
}

export interface ForfaitElectriciteDTO {
  idForfait: number;
  nomForfait: string;
  fournisseurId: number;
  fournisseurName: string;
  typeTarif: TypeTarif;
  puissanceCompteur: number;
  prixKWh: number;
  prixAbonnementMensuel: number;
  optionTarifaire: OptionTarifaireElectricite;
  estEngagement: boolean;
  dureeEngagement?: number;
  estIndexe: boolean;
  indiceIndexation?: number;
  origineElectricite: OrigineElectricite;
  servicesInclus: ServiceInclus[];
  promotionActive: boolean;
  prixKWhPromotionnel?: number;
  promotionDurationMonths?: number;
  visibility: boolean;
  summary: string;
  typesForfait: TypeForfaitElectriciteDTO[];
}
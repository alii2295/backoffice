import { TypeForfaitGazDTO } from "../type-forfait-gaz/type-forfait-gaz.model";

export enum OptionTarifaireGaz {
  OPTION_VERTE = 'OPTION_VERTE',
  OPTION_DUALE = 'OPTION_DUALE',
  OPTION_JEUNE = 'OPTION_JEUNE',
  OPTION_SENIOR = 'OPTION_SENIOR',
  OPTION_ECONOMIQUE = 'OPTION_ECONOMIQUE',
  OPTION_PREMIUM = 'OPTION_PREMIUM',
  OPTION_SOLIDAIRE = 'OPTION_SOLIDAIRE',
  OPTION_STANDARD = "OPTION_STANDARD"
}

export enum OrigineEnergie {
  GAZ_NATUREL = 'GAZ_NATUREL',
  BIOMETHANE = 'BIOMETHANE',
  GAZ_DE_PETROLE_LIQUEFIE = 'GAZ_DE_PETROLE_LIQUEFIE',
  GAZ_DE_VILLE = 'GAZ_DE_VILLE',
  GAZ_NON_CONVENTIONNEL = 'GAZ_NON_CONVENTIONNEL',
  GAZ_RENOUVELABLE = 'GAZ_RENOUVELABLE',
  HYDROGENE = 'HYDROGENE',
  GAZ_IMPORTE = 'GAZ_IMPORTE',
  GAZ_LOCAL = 'GAZ_LOCAL',
  GAZ_FOSSILE = 'GAZ_FOSSILE',
  MIXTE = "MIXTE"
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

export interface ForfaitGazDTO {
  idForfaitGaz: number;
  nomForfait: string;
  fournisseurId: number;
  fournisseurName: string;
  typeTarif: TypeTarif;
  puissanceSouscrite: number;
  prixKWh: number;
  prixAbonnementMensuel: number;
  optionTarifaire: OptionTarifaireGaz;
  estIndexe: boolean;
  indiceIndexation?: number;
  estEngagement: boolean;
  dureeEngagement?: number;
  origineEnergie: OrigineEnergie;
  servicesInclus: ServiceInclus[];
  biogazPercentage: number;
  promotionActive: boolean;
  prixKWhPromotionnel?: number;
  promotionDurationMonths?: number;
  visibility: boolean;
  summary: string;
  typesForfait: TypeForfaitGazDTO[];
}
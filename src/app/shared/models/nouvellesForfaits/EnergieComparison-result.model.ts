export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message?: string;
  data: T;
}

export interface EnergyComparisonResult {
  newElectricityOffers: NewElectricityOffer[];
  newGazOffers: NewGazOffer[];
  timestamp: Date;
  totalNewOffers: number;
  prixKWh: number

}

export interface NewGazOffer {
  nomOffre: string;
  fournisseur: string;
  promotion: string;
  description: string;
  biogazPercent: number;
  lienDetails: string;
  lienOffre: string;
  prixKWh: number
}

export interface NewElectricityOffer {
  nomOffre: string;
  fournisseur: string;
  promotion: string;
  description: string;
  lienDetails: string;
  lienOffre: string;
  prixKWh: number
}
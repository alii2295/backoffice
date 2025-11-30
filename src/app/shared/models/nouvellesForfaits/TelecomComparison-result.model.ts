export interface ApiResponse<T = any> {
  status: 'success' | 'error';
  message?: string;
  data: T;
}

export interface ComparisonResult {
  newMobileOffers: NewMobileOffer[];
  newInternetOffers: NewInternetOffer[];
  timestamp: Date;
  totalNewOffers: number;
}

export interface NewInternetOffer {
  nomOffre: string;
  prix: number;
  typeConnexion: string;
  operateur: string;
  lien_offre: string;
}

export interface NewMobileOffer {
  nomOffre: string;
  prix: number;
  dataGo: number;
  operateur: string;
  lien_offre: string;
}
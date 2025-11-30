import { TypeForfaitInternetDTO } from "../type-forfait-internet/type-forfait-internet";

export interface ForfaitInternetDTO {
    id: number;
    name: string;
    operatorId: number;
    operateurName: string;
    basePrice: number;
    isWithPromotion: boolean;
    offerPrice: number;
    offerDurationMonths: number;
    technologies: Technology[];
    typeDebit: TypeDebit;
    debit: number;
    debitDownload: number;
    debitUpload: number;
    isWithTV: boolean;
    nbChaineTV: number;
    isWithEngagement: boolean;
    engagementDuration: number;
    isWithPhone: boolean;
    callLimitHours: number;
    internetLimitGB: number;
    roamingIncluded: boolean;
    roamingRegions: RoamingRegionInternet[];
    isRoamingCallUnlimited: boolean;
    roamingCallLimitHours: number;
    isWithRepeater: boolean;
    nbrRepeaters: number;
    additionalHosts: number;
    activationCost: number;
    terminationCost: number;
    terminationRefund: number;
    linkOffer: string;
    summary: string;
    visibility: boolean;
    typesForfait: TypeForfaitInternetDTO[];
  }



  export enum Technology {
    ADSL = 'ADSL',
    FIBRE = 'FIBRE',
    THD = 'THD',
    _4G = '4G',
    _4G_PLUS = '4G+',
    _5G = '5G',
    SAT = 'SAT'
  }
  
  export enum RoamingRegionInternet {
    EUROPE = 'EUROPE',        
    DOM = 'DOM',           
    USA = 'USA',           
    CANADA = 'CANADA',        
    AFRICA = 'AFRICA',        
    MIDDLE_EAST = 'MIDDLE_EAST',   
    LATIN_AMERICA = 'LATIN_AMERICA', 
    OCEANIA = 'OCEANIA',       
    WORLDWIDE = 'WORLDWIDE'      
  }
export enum TypeDebit {
    LOW_SPEED,      
    MEDIUM_SPEED,   
    HIGH_SPEED,     
    ULTRA_SPEED  
}



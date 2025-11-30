import { TypeForfaitMobile } from '../type-forfait-mobile/type-forfait-mobile';

export interface ForfaitMobile {
  id: number;
  name: string;
  operatorId: number;
  operateurName: string;
  basePrice: number;
  isWithPromotion: boolean;
  offerPrice: number;
  offerDurationMonths: number;
  typeDebit: TypeDebit;
  internet: number;
  is5G: boolean;
  isUnlimitedCalls: boolean;
  callLimit: number;
  isUnlimitedSMS: boolean;
  smsLimit: number;
  isUnlimitedMMS: boolean;
  mmsLimit: number;
  simPrice: number;
  isWithTV: boolean;
  nbChaineTV: number;
  isWithEngagement: boolean;
  engagementDuration: number;
  isBlockable: boolean;
  multiSimOption: boolean;
  linkOffer: string;
  summary: string;
  visibility: boolean;
  networkType: NetworkType;
  isRoamingIncluded: boolean;
  roamingData: number;
  roamingRegions: RoamingRegion[];
  isRoamingCallUnlimited: boolean;
  roamingCallLimit: number;
  isRoamingSmsUnlimited: boolean;
  roamingSmsLimit: number;
  reducedSpeedAfterLimit: number;
 typesForfait: TypeForfaitMobile[];
}


export enum NetworkType {
    _2G = '_2G',
    _2G_PLUS = '_2G_PLUS',
    _3G = '_3G',
    _3G_PLUS = '_3G_PLUS',
    _4G = '_4G',
    _4G_PLUS = '_4G_PLUS',
    _5G = '_5G',
    _5G_PLUS = '_5G_PLUS'
  }

  export enum RoamingRegion {
    EUROPE = 'EUROPE',
    DOM = 'DOM',
    USA = 'USA',
    CANADA = 'CANADA',
    ASIA = 'ASIA',
    AFRICA = 'AFRICA',
    MIDDLE_EAST = 'MIDDLE_EAST',
    LATIN_AMERICA = 'LATIN_AMERICA',
    OCEANIA = 'OCEANIA',
    WORLDWIDE = 'WORLDWIDE'
  }

  export enum TypeDebit {
    KO = 'KO',
    MO = 'MO',
    GO = 'GO',
    TO = 'TO',
    KBPS = 'KBPS',
    MBPS = 'MBPS',
    GBPS = 'GBPS'
  }

 
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterHiddenOffers'
})
export class FilterHiddenOffersPipe implements PipeTransform {
  transform(offers: any[], hiddenOffers: Set<string>): any[] {
    if (!offers || !hiddenOffers) return offers;
    
    return offers.filter(offer => {
      const offerId = `${offer.nomOffre}-${offer.operateur}-${offer.prix}`.toLowerCase();
      return !hiddenOffers.has(offerId);
    });
  }
}
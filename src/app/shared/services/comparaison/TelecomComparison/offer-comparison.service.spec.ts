import { TestBed } from '@angular/core/testing';

import { OfferComparisonService } from './offer-comparison.service';

describe('OfferComparisonService', () => {
  let service: OfferComparisonService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OfferComparisonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

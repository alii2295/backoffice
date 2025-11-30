import { TestBed } from '@angular/core/testing';

import { EnergieComparaisonService } from './energie-comparaison.service';

describe('EnergieComparaisonService', () => {
  let service: EnergieComparaisonService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnergieComparaisonService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

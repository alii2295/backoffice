import { TestBed } from '@angular/core/testing';

import { ForfzitElectriciteServiceService } from './forfait-electricite-service.service';

describe('ForfzitElectriciteServiceService', () => {
  let service: ForfzitElectriciteServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForfzitElectriciteServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

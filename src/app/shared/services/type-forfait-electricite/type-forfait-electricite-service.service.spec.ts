import { TestBed } from '@angular/core/testing';

import { TypeForfaitElectriciteServiceService } from './type-forfait-electricite-service.service';

describe('TypeForfaitElectriciteServiceService', () => {
  let service: TypeForfaitElectriciteServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TypeForfaitElectriciteServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

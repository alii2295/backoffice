import { TestBed } from '@angular/core/testing';

import { TypeForfaitInternetServiceService } from './type-forfait-internet-service.service';

describe('TypeForfaitInternetServiceService', () => {
  let service: TypeForfaitInternetServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TypeForfaitInternetServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

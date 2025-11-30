import { TestBed } from '@angular/core/testing';

import { ForfaitInternetServiceService } from './forfait-internet-service.service';

describe('ForfaitInternetServiceService', () => {
  let service: ForfaitInternetServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForfaitInternetServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

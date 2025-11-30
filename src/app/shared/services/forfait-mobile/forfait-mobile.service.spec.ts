import { TestBed } from '@angular/core/testing';

import { ForfaitMobileService } from './forfait-mobile.service';

describe('ForfaitMobileService', () => {
  let service: ForfaitMobileService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForfaitMobileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

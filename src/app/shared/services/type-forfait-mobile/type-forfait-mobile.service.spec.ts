import { TestBed } from '@angular/core/testing';

import { TypeForfaitMobileService } from './type-forfait-mobile.service';

describe('TypeForfaitMobileService', () => {
  let service: TypeForfaitMobileService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TypeForfaitMobileService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

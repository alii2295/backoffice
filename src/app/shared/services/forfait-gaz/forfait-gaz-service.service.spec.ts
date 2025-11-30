import { TestBed } from '@angular/core/testing';

import { ForfaitGazServiceService } from './forfait-gaz-service.service';

describe('ForfaitGazServiceService', () => {
  let service: ForfaitGazServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ForfaitGazServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

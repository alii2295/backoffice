import { TestBed } from '@angular/core/testing';

import { TypeForfaitGazServiceService } from './type-forfait-gaz-service.service';

describe('TypeForfaitGazServiceService', () => {
  let service: TypeForfaitGazServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TypeForfaitGazServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { FRouteService } from './froute.service';

describe('FRouteService', () => {
  let service: FRouteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FRouteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { EffetService } from './effet.service';

describe('EffetService', () => {
  let service: EffetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EffetService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { User8serviceService } from './user8service.service';

describe('User8serviceService', () => {
  let service: User8serviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(User8serviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

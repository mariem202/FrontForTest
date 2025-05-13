import { TestBed } from '@angular/core/testing';

import { ModuleTransactionService } from './module-transaction.service';

describe('ModuleTransactionService', () => {
  let service: ModuleTransactionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ModuleTransactionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

import { TestBed } from '@angular/core/testing';

import { GlobalconstService } from './globalconst.service';

describe('GlobalconstService', () => {
  let service: GlobalconstService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GlobalconstService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

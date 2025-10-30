import { TestBed } from '@angular/core/testing';

import { AppresourceService } from './appresource.service';

describe('AppresourceService', () => {
  let service: AppresourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppresourceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

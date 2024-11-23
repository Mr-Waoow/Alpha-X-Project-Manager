import { TestBed } from '@angular/core/testing';

import { SharedStatesService } from './shared-states.service';

describe('SharedStatesService', () => {
  let service: SharedStatesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedStatesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

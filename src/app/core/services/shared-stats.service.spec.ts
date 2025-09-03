import { TestBed } from '@angular/core/testing';

import { SharedStatsService } from './shared-stats.service';

describe('SharedStatsService', () => {
  let service: SharedStatsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharedStatsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

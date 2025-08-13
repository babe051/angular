import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashAnalytics } from './dash-analytics';

describe('DashAnalytics', () => {
  let component: DashAnalytics;
  let fixture: ComponentFixture<DashAnalytics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashAnalytics]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashAnalytics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

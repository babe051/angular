import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardTraceability } from './dashboard-traceability';

describe('DashboardTraceability', () => {
  let component: DashboardTraceability;
  let fixture: ComponentFixture<DashboardTraceability>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardTraceability]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboardTraceability);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

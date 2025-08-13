import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApexChart } from './apex-chart';

describe('ApexChart', () => {
  let component: ApexChart;
  let fixture: ComponentFixture<ApexChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApexChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApexChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoreChart } from './core-chart';

describe('CoreChart', () => {
  let component: CoreChart;
  let fixture: ComponentFixture<CoreChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoreChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoreChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

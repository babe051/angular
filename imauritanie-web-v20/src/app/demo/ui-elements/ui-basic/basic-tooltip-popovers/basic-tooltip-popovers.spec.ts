import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicTooltipPopovers } from './basic-tooltip-popovers';

describe('BasicTooltipPopovers', () => {
  let component: BasicTooltipPopovers;
  let fixture: ComponentFixture<BasicTooltipPopovers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicTooltipPopovers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicTooltipPopovers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

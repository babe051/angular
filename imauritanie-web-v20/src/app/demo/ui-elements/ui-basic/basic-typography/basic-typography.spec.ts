import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicTypography } from './basic-typography';

describe('BasicTypography', () => {
  let component: BasicTypography;
  let fixture: ComponentFixture<BasicTypography>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicTypography]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicTypography);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

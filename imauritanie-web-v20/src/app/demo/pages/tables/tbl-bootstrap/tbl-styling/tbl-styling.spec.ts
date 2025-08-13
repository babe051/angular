import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblStyling } from './tbl-styling';

describe('TblStyling', () => {
  let component: TblStyling;
  let fixture: ComponentFixture<TblStyling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TblStyling]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblStyling);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

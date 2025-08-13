import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblBasic } from './tbl-basic';

describe('TblBasic', () => {
  let component: TblBasic;
  let fixture: ComponentFixture<TblBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TblBasic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblBasic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

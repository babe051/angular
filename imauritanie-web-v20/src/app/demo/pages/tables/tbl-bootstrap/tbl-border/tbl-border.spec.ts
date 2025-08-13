import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblBorder } from './tbl-border';

describe('TblBorder', () => {
  let component: TblBorder;
  let fixture: ComponentFixture<TblBorder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TblBorder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblBorder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

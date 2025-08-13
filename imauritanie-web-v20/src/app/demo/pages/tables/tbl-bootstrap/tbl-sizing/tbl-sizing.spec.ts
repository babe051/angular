import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblSizing } from './tbl-sizing';

describe('TblSizing', () => {
  let component: TblSizing;
  let fixture: ComponentFixture<TblSizing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TblSizing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblSizing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

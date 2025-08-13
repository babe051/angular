import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TblBootstrap } from './tbl-bootstrap';

describe('TblBootstrap', () => {
  let component: TblBootstrap;
  let fixture: ComponentFixture<TblBootstrap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TblBootstrap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TblBootstrap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

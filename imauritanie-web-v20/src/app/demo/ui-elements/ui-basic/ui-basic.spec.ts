import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UiBasic } from './ui-basic';

describe('UiBasic', () => {
  let component: UiBasic;
  let fixture: ComponentFixture<UiBasic>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiBasic]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UiBasic);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

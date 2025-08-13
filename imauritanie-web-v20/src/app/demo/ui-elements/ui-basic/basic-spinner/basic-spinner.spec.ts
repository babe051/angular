import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicSpinner } from './basic-spinner';

describe('BasicSpinner', () => {
  let component: BasicSpinner;
  let fixture: ComponentFixture<BasicSpinner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicSpinner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicSpinner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

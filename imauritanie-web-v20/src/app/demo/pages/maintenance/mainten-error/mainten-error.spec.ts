import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenError } from './mainten-error';

describe('MaintenError', () => {
  let component: MaintenError;
  let fixture: ComponentFixture<MaintenError>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenError]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenError);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

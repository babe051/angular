import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewAdministrationComponent } from './add-new-adminstration.component';

describe('AddNewAdministrationComponent', () => {
  let component: AddNewAdministrationComponent;
  let fixture: ComponentFixture<AddNewAdministrationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddNewAdministrationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddNewAdministrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

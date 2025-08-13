import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewAdminstrations } from './add-new-adminstrations';

describe('AddNewAdminstrations', () => {
  let component: AddNewAdminstrations;
  let fixture: ComponentFixture<AddNewAdminstrations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewAdminstrations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddNewAdminstrations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

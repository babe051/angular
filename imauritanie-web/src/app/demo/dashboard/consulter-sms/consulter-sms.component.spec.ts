import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterSMSComponent } from './consulter-sms.component';

describe('ConsulterUsersComponent', () => {
  let component: ConsulterSMSComponent;
  let fixture: ComponentFixture<ConsulterSMSComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterSMSComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterSMSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

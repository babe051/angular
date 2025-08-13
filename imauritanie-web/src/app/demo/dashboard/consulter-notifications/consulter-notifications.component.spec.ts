import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultNotificationsComponent } from './consulter-notifications.component';

describe('ConsultNotificationsComponent', () => {
  let component: ConsultNotificationsComponent;
  let fixture: ComponentFixture<ConsultNotificationsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsultNotificationsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsultNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

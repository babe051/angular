import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterSms } from './consulter-sms';

describe('ConsulterSms', () => {
  let component: ConsulterSms;
  let fixture: ComponentFixture<ConsulterSms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterSms]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterSms);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

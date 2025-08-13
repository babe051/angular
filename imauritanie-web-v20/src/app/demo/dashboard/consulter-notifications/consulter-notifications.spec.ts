import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterNotifications } from './consulter-notifications';

describe('ConsulterNotifications', () => {
  let component: ConsulterNotifications;
  let fixture: ComponentFixture<ConsulterNotifications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterNotifications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterNotifications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

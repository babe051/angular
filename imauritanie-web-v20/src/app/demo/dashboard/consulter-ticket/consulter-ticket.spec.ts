import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterTicket } from './consulter-ticket';

describe('ConsulterTicket', () => {
  let component: ConsulterTicket;
  let fixture: ComponentFixture<ConsulterTicket>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterTicket]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterTicket);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

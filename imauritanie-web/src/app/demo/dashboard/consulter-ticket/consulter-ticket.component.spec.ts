import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterTicketComponent } from './consulter-ticket.component';

describe('ConsulterTicketComponent', () => {
  let component: ConsulterTicketComponent;
  let fixture: ComponentFixture<ConsulterTicketComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterTicketComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterTicketComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

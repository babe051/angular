import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterPaiementEncrsComponent } from './consulter-paiement.component';

describe('ConsulterUsersComponent', () => {
  let component: ConsulterPaiementEncrsComponent;
  let fixture: ComponentFixture<ConsulterPaiementEncrsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterPaiementEncrsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterPaiementEncrsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

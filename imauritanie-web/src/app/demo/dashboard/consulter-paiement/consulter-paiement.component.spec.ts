import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterPaiementComponent } from './consulter-paiement.component';

describe('ConsulterUsersComponent', () => {
  let component: ConsulterPaiementComponent;
  let fixture: ComponentFixture<ConsulterPaiementComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterPaiementComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterPaiementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

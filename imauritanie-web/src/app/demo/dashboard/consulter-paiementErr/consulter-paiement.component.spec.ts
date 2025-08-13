import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterPaiementErrComponent } from './consulter-paiement.component';

describe('ConsulterUsersComponent', () => {
  let component: ConsulterPaiementErrComponent;
  let fixture: ComponentFixture<ConsulterPaiementErrComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterPaiementErrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterPaiementErrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

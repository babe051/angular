import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterPaiement } from './consulter-paiement';

describe('ConsulterPaiement', () => {
  let component: ConsulterPaiement;
  let fixture: ComponentFixture<ConsulterPaiement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterPaiement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterPaiement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

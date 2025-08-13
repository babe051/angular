import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterPaiementEncrs } from './consulter-paiement-encrs';

describe('ConsulterPaiementEncrs', () => {
  let component: ConsulterPaiementEncrs;
  let fixture: ComponentFixture<ConsulterPaiementEncrs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterPaiementEncrs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterPaiementEncrs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

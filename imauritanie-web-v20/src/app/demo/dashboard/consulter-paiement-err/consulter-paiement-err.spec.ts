import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterPaiementErr } from './consulter-paiement-err';

describe('ConsulterPaiementErr', () => {
  let component: ConsulterPaiementErr;
  let fixture: ComponentFixture<ConsulterPaiementErr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterPaiementErr]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterPaiementErr);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

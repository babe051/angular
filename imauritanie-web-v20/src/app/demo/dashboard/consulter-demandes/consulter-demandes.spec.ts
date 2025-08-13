import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterDemandes } from './consulter-demandes';

describe('ConsulterDemandes', () => {
  let component: ConsulterDemandes;
  let fixture: ComponentFixture<ConsulterDemandes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterDemandes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterDemandes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

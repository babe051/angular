import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterClaimsArch } from './consulter-claims-arch';

describe('ConsulterClaimsArch', () => {
  let component: ConsulterClaimsArch;
  let fixture: ComponentFixture<ConsulterClaimsArch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterClaimsArch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterClaimsArch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

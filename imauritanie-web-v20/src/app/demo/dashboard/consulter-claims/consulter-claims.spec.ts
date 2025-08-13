import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterClaims } from './consulter-claims';

describe('ConsulterClaims', () => {
  let component: ConsulterClaims;
  let fixture: ComponentFixture<ConsulterClaims>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterClaims]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterClaims);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

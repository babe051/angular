import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterAdministrations } from './consulter-administrations';

describe('ConsulterAdministrations', () => {
  let component: ConsulterAdministrations;
  let fixture: ComponentFixture<ConsulterAdministrations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterAdministrations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterAdministrations);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

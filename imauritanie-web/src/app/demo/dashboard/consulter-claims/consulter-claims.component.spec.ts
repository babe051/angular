import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterClaimsComponent } from './consulter-claims.component';

describe('ConsulterClaimsComponent', () => {
  let component: ConsulterClaimsComponent;
  let fixture: ComponentFixture<ConsulterClaimsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterClaimsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterClaimsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

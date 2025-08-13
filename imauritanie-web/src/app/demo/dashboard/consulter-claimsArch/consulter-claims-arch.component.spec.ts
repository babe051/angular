import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsulterClaimsArchComponent } from './consulter-claims-arch.component';


describe('ConsulterClaimsArchComponent', () => {
  let component: ConsulterClaimsArchComponent;
  let fixture: ComponentFixture<ConsulterClaimsArchComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterClaimsArchComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterClaimsArchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

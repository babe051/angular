import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterAdminstrationComponent } from './consulter-administrations.component';

describe('ConsulterAdminstrationComponent', () => {
  let component: ConsulterAdminstrationComponent;
  let fixture: ComponentFixture<ConsulterAdminstrationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterAdminstrationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterAdminstrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

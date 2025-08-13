import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineMapComponent } from './machineMap.component';

describe('MapComponent', () => {
  let component: MachineMapComponent;
  let fixture: ComponentFixture<MachineMapComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MachineMapComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MachineMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MachineMap } from './machine-map';

describe('MachineMap', () => {
  let component: MachineMap;
  let fixture: ComponentFixture<MachineMap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MachineMap]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MachineMap);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

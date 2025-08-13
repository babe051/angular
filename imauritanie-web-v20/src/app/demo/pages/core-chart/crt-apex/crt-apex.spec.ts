import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrtApex } from './crt-apex';

describe('CrtApex', () => {
  let component: CrtApex;
  let fixture: ComponentFixture<CrtApex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrtApex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrtApex);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

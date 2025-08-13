import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicModal } from './basic-modal';

describe('BasicModal', () => {
  let component: BasicModal;
  let fixture: ComponentFixture<BasicModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

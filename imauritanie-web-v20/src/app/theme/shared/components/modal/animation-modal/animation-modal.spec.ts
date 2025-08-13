import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimationModal } from './animation-modal';

describe('AnimationModal', () => {
  let component: AnimationModal;
  let fixture: ComponentFixture<AnimationModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimationModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnimationModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

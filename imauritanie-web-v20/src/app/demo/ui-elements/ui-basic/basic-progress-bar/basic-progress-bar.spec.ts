import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicProgressBar } from './basic-progress-bar';

describe('BasicProgressBar', () => {
  let component: BasicProgressBar;
  let fixture: ComponentFixture<BasicProgressBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicProgressBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicProgressBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

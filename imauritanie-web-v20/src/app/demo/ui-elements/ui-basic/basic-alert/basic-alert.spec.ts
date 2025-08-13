import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicAlert } from './basic-alert';

describe('BasicAlert', () => {
  let component: BasicAlert;
  let fixture: ComponentFixture<BasicAlert>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicAlert]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicAlert);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

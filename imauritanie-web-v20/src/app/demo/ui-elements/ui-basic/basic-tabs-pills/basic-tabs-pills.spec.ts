import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicTabsPills } from './basic-tabs-pills';

describe('BasicTabsPills', () => {
  let component: BasicTabsPills;
  let fixture: ComponentFixture<BasicTabsPills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicTabsPills]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicTabsPills);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

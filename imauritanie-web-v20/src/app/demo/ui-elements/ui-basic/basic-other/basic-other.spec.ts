import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicOther } from './basic-other';

describe('BasicOther', () => {
  let component: BasicOther;
  let fixture: ComponentFixture<BasicOther>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicOther]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicOther);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

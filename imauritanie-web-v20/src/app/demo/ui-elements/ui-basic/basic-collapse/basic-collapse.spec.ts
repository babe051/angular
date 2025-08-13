import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicCollapse } from './basic-collapse';

describe('BasicCollapse', () => {
  let component: BasicCollapse;
  let fixture: ComponentFixture<BasicCollapse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicCollapse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicCollapse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

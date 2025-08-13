import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommonContent } from './common-content';

describe('CommonContent', () => {
  let component: CommonContent;
  let fixture: ComponentFixture<CommonContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommonContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommonContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

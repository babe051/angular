import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicBadge } from './basic-badge';

describe('BasicBadge', () => {
  let component: BasicBadge;
  let fixture: ComponentFixture<BasicBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicBadge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicBadge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

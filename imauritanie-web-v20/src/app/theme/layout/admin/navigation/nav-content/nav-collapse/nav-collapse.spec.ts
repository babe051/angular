import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavCollapse } from './nav-collapse';

describe('NavCollapse', () => {
  let component: NavCollapse;
  let fixture: ComponentFixture<NavCollapse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavCollapse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavCollapse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

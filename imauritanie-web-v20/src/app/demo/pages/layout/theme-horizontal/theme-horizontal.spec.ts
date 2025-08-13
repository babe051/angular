import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThemeHorizontal } from './theme-horizontal';

describe('ThemeHorizontal', () => {
  let component: ThemeHorizontal;
  let fixture: ComponentFixture<ThemeHorizontal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemeHorizontal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThemeHorizontal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

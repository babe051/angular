import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenComingSoon } from './mainten-coming-soon';

describe('MaintenComingSoon', () => {
  let component: MaintenComingSoon;
  let fixture: ComponentFixture<MaintenComingSoon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaintenComingSoon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaintenComingSoon);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

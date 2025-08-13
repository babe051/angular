import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MapAgree } from './map-agree';

describe('MapAgree', () => {
  let component: MapAgree;
  let fixture: ComponentFixture<MapAgree>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MapAgree]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MapAgree);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

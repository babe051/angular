import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicCards } from './basic-cards';

describe('BasicCards', () => {
  let component: BasicCards;
  let fixture: ComponentFixture<BasicCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicCards);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

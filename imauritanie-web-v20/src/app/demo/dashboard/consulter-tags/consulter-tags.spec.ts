import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterTags } from './consulter-tags';

describe('ConsulterTags', () => {
  let component: ConsulterTags;
  let fixture: ComponentFixture<ConsulterTags>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterTags]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterTags);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

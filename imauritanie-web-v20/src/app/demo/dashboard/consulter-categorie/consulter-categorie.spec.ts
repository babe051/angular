import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterCategorie } from './consulter-categorie';

describe('ConsulterCategorie', () => {
  let component: ConsulterCategorie;
  let fixture: ComponentFixture<ConsulterCategorie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterCategorie]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterCategorie);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

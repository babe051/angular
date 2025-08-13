import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsDemande } from './details-demande';

describe('DetailsDemande', () => {
  let component: DetailsDemande;
  let fixture: ComponentFixture<DetailsDemande>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsDemande]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailsDemande);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

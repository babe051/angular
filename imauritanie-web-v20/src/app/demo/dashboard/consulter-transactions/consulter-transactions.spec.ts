import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterTransactions } from './consulter-transactions';

describe('ConsulterTransactions', () => {
  let component: ConsulterTransactions;
  let fixture: ComponentFixture<ConsulterTransactions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsulterTransactions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsulterTransactions);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

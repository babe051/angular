import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsulterTransactionsComponent } from './consulter-transactions.component';

describe('ConsulterTransactionComponent', () => {
  let component: ConsulterTransactionsComponent;
  let fixture: ComponentFixture<ConsulterTransactionsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConsulterTransactionsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConsulterTransactionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

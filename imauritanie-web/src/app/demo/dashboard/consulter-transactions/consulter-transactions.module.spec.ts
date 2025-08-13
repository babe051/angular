import { ConsulterTransactionsComponent } from './consulter-transactions.component';

describe('ConsulterTransactionModule', () => {
  let ConsulterTransactionsModule: ConsulterTransactionsComponent;

  beforeEach(() => {
    ConsulterTransactionsModule = new ConsulterTransactionsComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterTransactionsModule).toBeTruthy();
  });
});

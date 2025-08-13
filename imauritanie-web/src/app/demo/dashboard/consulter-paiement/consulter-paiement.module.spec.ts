import { ConsulterPaiementComponent } from './consulter-paiement.component';

describe('ConsulterPaiementModule', () => {
  let ConsulterPaiementModule: ConsulterPaiementComponent;

  beforeEach(() => {
    ConsulterPaiementModule = new ConsulterPaiementComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterPaiementModule).toBeTruthy();
  });
});

import { ConsulterClaimsComponent } from './consulter-claims.component';

describe('ConsulterClaimsModule', () => {
  let ConsulterClaimsModule: ConsulterClaimsComponent;

  beforeEach(() => {
    ConsulterClaimsModule = new ConsulterClaimsComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterClaimsModule).toBeTruthy();
  });
});

import { ConsulterClaimsArchComponent } from "./consulter-claims-arch.component";
import { ConsulterClaimsArchModule } from "./consulter-claims-arch.module";

describe('ConsulterClaimsModule', () => {
  let ConsulterClaimsArchModule: ConsulterClaimsArchComponent;

  beforeEach(() => {
    ConsulterClaimsArchModule = new ConsulterClaimsArchComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterClaimsArchModule).toBeTruthy();
  });
});

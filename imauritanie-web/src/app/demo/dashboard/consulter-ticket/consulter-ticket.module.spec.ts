import { ConsulterTicketComponent } from './consulter-ticket.component';

describe('ConsulterTicketModule', () => {
  let ConsulterTicketModule: ConsulterTicketComponent;

  beforeEach(() => {
    ConsulterTicketModule = new ConsulterTicketComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterTicketModule).toBeTruthy();
  });
});

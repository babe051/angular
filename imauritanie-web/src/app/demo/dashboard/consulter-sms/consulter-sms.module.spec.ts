import { ConsulterSMSComponent } from './consulter-sms.component';

describe('ConsulterSMSModule', () => {
  let ConsulterSMSModule: ConsulterSMSComponent;

  beforeEach(() => {
    ConsulterSMSModule = new ConsulterSMSComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterSMSModule).toBeTruthy();
  });
});

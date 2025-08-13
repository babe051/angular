import { CreateNotifComponent } from './add-new-notif.component';

describe('CreateNNotifModule', () => {
  let CreateNNotifModule: CreateNotifComponent;

  beforeEach(() => {
    CreateNNotifModule = new CreateNotifComponent();
  });

  it('should create an instance', () => {
    expect(CreateNNotifModule).toBeTruthy();
  });
});

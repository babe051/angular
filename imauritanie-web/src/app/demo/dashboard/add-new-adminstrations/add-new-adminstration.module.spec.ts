import { AddNewAdministrationComponent } from './add-new-adminstration.component';

describe('AddNewAdminstrationModule', () => {
  let AddNewAdminstrationModule: AddNewAdministrationComponent;

  beforeEach(() => {
    AddNewAdminstrationModule = new AddNewAdministrationComponent();
  });

  it('should create an instance', () => {
    expect(AddNewAdminstrationModule).toBeTruthy();
  });
});

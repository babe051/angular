import { ConsulterCategorieComponent } from "./consulter-categorie.component";

describe('ConsulterCategorieModule', () => {
  let ConsulterCategorieModule: ConsulterCategorieComponent;

  beforeEach(() => {
    ConsulterCategorieModule = new ConsulterCategorieComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterCategorieModule).toBeTruthy();
  });
});

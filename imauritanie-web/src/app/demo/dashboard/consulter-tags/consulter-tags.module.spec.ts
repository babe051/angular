import { ConsulterTagsComponent } from "./consulter-tags.component";

describe('ConsulterTagsModule', () => {
  let ConsulterTagsModule: ConsulterTagsComponent;

  beforeEach(() => {
    ConsulterTagsModule = new ConsulterTagsComponent();
  });

  it('should create an instance', () => {
    expect(ConsulterTagsModule).toBeTruthy();
  });
});

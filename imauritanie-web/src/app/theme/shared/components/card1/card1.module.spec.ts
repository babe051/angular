import { CardModule1 } from './card1.module';


describe('CardModule', () => {
  let cardModule: CardModule1;

  beforeEach(() => {
    cardModule = new CardModule1();
  });

  it('should create an instance', () => {
    expect(cardModule).toBeTruthy();
  });
});

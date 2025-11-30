import { FilterHiddenOffersPipe } from './filter-hidden-offers.pipe';

describe('FilterHiddenOffersPipe', () => {
  it('create an instance', () => {
    const pipe = new FilterHiddenOffersPipe();
    expect(pipe).toBeTruthy();
  });
});

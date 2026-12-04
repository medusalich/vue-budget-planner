import { describe, it, expect } from 'vitest';
import { calculateShareOfTotal } from '../app/utils/expenseShares';

describe('calculateShareOfTotal', () => {
  it('returns the share of the total as a fraction', () => {
    expect(calculateShareOfTotal(50, 200)).toBe(0.25);
  });

  it('returns 0 when nothing was spent in the month', () => {
    expect(calculateShareOfTotal(0, 0)).toBe(0);
  });
});

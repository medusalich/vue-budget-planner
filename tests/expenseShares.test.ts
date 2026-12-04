import { describe, it, expect } from 'vitest';
import { calculateShareOfTotal, formatShareOfTotal } from '../app/utils/expenseShares';

describe('calculateShareOfTotal', () => {
  it('returns the share of the total as a fraction', () => {
    expect(calculateShareOfTotal(50, 200)).toBe(0.25);
  });

  it('returns 0 when nothing was spent in the month', () => {
    expect(calculateShareOfTotal(0, 0)).toBe(0);
  });
});

describe('formatShareOfTotal', () => {
  it('formats the share as a whole percentage', () => {
    expect(formatShareOfTotal(5826, 10000)).toBe('58\u00A0%');
  });

  it('marks a share that would round to 0 as less than 1 percent', () => {
    expect(formatShareOfTotal(99, 220992)).toBe('<\u00A01\u00A0%');
  });

  it('shows 0 percent for a category with nothing booked', () => {
    expect(formatShareOfTotal(0, 220992)).toBe('0\u00A0%');
  });
});

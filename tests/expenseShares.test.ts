import { describe, it, expect } from 'vitest';
import {
  calculateShareOfTotal,
  formatShareOfTotal,
  calculateExpensesByCategory,
  formatShareInUnits,
} from '../app/utils/expenseShares';
import type { Category, Transaction } from '../app/types';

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

const groceriesCategory: Category = {
  id: 'groceries',
  name: 'Lebensmittel',
  type: 'expense',
  icon: 'mdi-cart',
  color: '#c62828',
  is_archived: false,
};

const groceriesTransaction: Transaction = {
  id: 'tx-902',
  amount_cents: 4000,
  booked_on: '2026-11-30',
  category_id: 'groceries',
  account_id: 'user-1-account',
  note: null,
  created_by: 'user-1',
  created_at: '2026-11-30T18:00:00Z',
};

const salaryCategory: Category = {
  id: 'salary',
  name: 'Gehalt',
  type: 'income',
  icon: 'mdi-cash',
  color: '#2e7d32',
  is_archived: false,
};

describe('calculateExpensesByCategory', () => {
  it('returns each expense category with its booked amount', () => {
    expect(calculateExpensesByCategory([groceriesTransaction], [groceriesCategory])).toEqual([
      { category: groceriesCategory, cents: 4000 },
    ]);
  });

  it('leaves out income categories', () => {
    expect(
      calculateExpensesByCategory([groceriesTransaction], [salaryCategory, groceriesCategory]),
    ).toEqual([{ category: groceriesCategory, cents: 4000 }]);
  });

  it('keeps an expense category with nothing booked at 0', () => {
    expect(calculateExpensesByCategory([], [groceriesCategory])).toEqual([
      { category: groceriesCategory, cents: 0 },
    ]);
  });

  it('adds up several bookings of the same category', () => {
    const secondGroceriesTransaction = { ...groceriesTransaction, id: 'tx-903', amount_cents: 2500 };

    expect(
      calculateExpensesByCategory(
        [groceriesTransaction, secondGroceriesTransaction],
        [groceriesCategory],
      ),
    ).toEqual([{ category: groceriesCategory, cents: 6500 }]);
  });

  it('keeps the order of the category list, not the order of the amounts', () => {
    const housingCategory = { ...groceriesCategory, id: 'housing', name: 'Wohnen & Nebenkosten' };

    expect(
      calculateExpensesByCategory([groceriesTransaction], [housingCategory, groceriesCategory]),
    ).toEqual([
      { category: housingCategory, cents: 0 },
      { category: groceriesCategory, cents: 4000 },
    ]);
  });

  it('ignores bookings whose category is unknown', () => {
    const unknownCategoryTransaction = { ...groceriesTransaction, category_id: 'unknown-category' };

    expect(
      calculateExpensesByCategory(
        [groceriesTransaction, unknownCategoryTransaction],
        [groceriesCategory],
      ),
    ).toEqual([{ category: groceriesCategory, cents: 4000 }]);
  });
});

describe('formatShareInUnits', () => {
  it('shows only the percentage when only percent is chosen', () => {
    expect(formatShareInUnits(5826, 10000, ['percent'])).toBe('58\u00A0%');
  });

  it('shows only the amount when only euro is chosen', () => {
    expect(formatShareInUnits(128000, 220992, ['euro'])).toBe('1.280,00\u00A0€');
  });

  it('shows the amount and the percentage when both are chosen', () => {
    expect(formatShareInUnits(128000, 220992, ['percent', 'euro'])).toBe('1.280,00\u00A0€ · 58\u00A0%');
  });
});

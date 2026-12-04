import type { Category, Transaction, CategoryExpense } from '~/types';

/**
 * Returns the ratio of `cents` to `totalCents` (`0.25` for a quarter),
 * or `0` when `totalCents` is `0`.
 */
export function calculateShareOfTotal(cents: number, totalCents: number): number {
  if (totalCents === 0) {
    return 0;
  }

  return cents / totalCents;
}

/** Below this, `Intl` would round a share down to `0 %`. */
const SMALLEST_SHARE_ROUNDED_TO_ONE_PERCENT = 0.005;

/**
 * Formats `cents` as a whole percentage of `totalCents`, e.g. `'58 %'`.
 * Returns `'< 1 %'` for tiny shares, so `'0 %'` only appears when `cents` is `0`.
 */
export function formatShareOfTotal(cents: number, totalCents: number): string {
  const share = calculateShareOfTotal(cents, totalCents);

  if (share > 0 && share < SMALLEST_SHARE_ROUNDED_TO_ONE_PERCENT) {
    return '<\u00A01\u00A0%';
  }

  return new Intl.NumberFormat('de-DE', { style: 'percent' }).format(share);
}

/**
 * Returns one entry per expense category, in list order, with the booked `cents`.
 * Bookings with an unknown category are not counted.
 */
export function calculateExpensesByCategory(
  transactions: Transaction[],
  categories: Category[],
): CategoryExpense[] {
  return categories
    .filter((category) => category.type === 'expense')
    .map((category) => {
      let cents = 0;

      for (const transaction of transactions) {
        if (transaction.category_id === category.id) {
          cents += transaction.amount_cents;
        }
      }

      return { category, cents };
    });
}

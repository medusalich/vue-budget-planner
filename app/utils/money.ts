import type { CategoryType } from '~/types';

/** Negative input is rejected - amounts in this application are always positive. */
export function parseAmountToCents(input: string): number | null {
  const normalized = input.trim().replace(',', '.');
  if (normalized === '') {
    return null;
  }

  const decimalDigits = normalized.split('.')[1];
  if (decimalDigits !== undefined && decimalDigits.length > 2) {
    return null;
  }

  const amount = Number(normalized);
  if (Number.isNaN(amount) || amount < 0) {
    return null;
  }

  return Math.round(amount * 100);
}

/** Formats `1250` as `'12,50 €'`. Zero never gets a minus sign, not even as `-0`. */
export function formatCentsAsEuro(cents: number): string {
  const euros = cents / 100;

  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
    signDisplay: 'negative',
  }).format(euros);
}

/** Puts a minus before expenses and no plus before income; stored amounts are always positive. */
export function formatCentsAsSignedEuro(cents: number, categoryType: CategoryType): string {
  return formatCentsAsEuro(categoryType === 'expense' ? -cents : cents);
}

/** Output is read back by parseAmountToCents - so no thousands separator and no currency sign. */
export function formatCentsForAmountInput(cents: number): string {
  return (cents / 100).toFixed(2).replace('.', ',');
}

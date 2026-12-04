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

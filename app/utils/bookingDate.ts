/**
 * Returns whether `bookedOn` is not after `today`.
 * Compares text, so both must be zero-padded `YYYY-MM-DD`.
 */
export function mayBeBookedOn(bookedOn: string, today: string): boolean {
  return bookedOn <= today;
}

/** Turns `'2026-12-04'` into `'04.12.2026'`. Expects zero-padded `YYYY-MM-DD`; nothing is checked. */
export function formatIsoDateAsGermanDate(bookedOn: string) {
  return bookedOn.split('-').reverse().join('.');
}

/** Returns the local date as zero-padded `YYYY-MM-DD`, not the UTC date `toISOString` gives. */
export function formatDateAsIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

/**
 * Dates a demo booking or its entry relative to today, so the demo data moves with the calendar.
 * If the date lies in the future, it is set to today.
 * All dates are `YYYY-MM-DD`.
 */
export function calculateDemoDate(monthsAgo: number, dayOfMonth: number, today: string): string {
  let month = getIsoMonthOfIsoDate(today);
  for (let step = 0; step < monthsAgo; step++) {
    month = getPreviousMonth(month);
  }
  const date = `${month}-${String(dayOfMonth).padStart(2, '0')}`;
  return mayBeBookedOn(date, today) ? date : today;
}

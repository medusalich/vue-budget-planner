/**
 * Dates a demo booking relative to today, so the demo data moves with the calendar.
 * If the date lies in the future, it is set to today.
 * All dates are `YYYY-MM-DD`.
 */
export function calculateDemoBookedOn(monthsAgo: number, dayOfMonth: number, today: string): string {
  let bookedMonth = getIsoMonthOfIsoDate(today);
  for (let step = 0; step < monthsAgo; step++) {
    bookedMonth = getPreviousMonth(bookedMonth);
  }
  const bookedOn = `${bookedMonth}-${String(dayOfMonth).padStart(2, '0')}`;
  return mayBeBookedOn(bookedOn, today) ? bookedOn : today;
}

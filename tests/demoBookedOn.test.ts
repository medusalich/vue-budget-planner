import { describe, it, expect } from 'vitest';
import { calculateDemoBookedOn } from '../app/utils/demoBookedOn';

describe('calculateDemoBookedOn', () => {
  it('places a booking of the current month on the given day', () => {
    expect(calculateDemoBookedOn(0, 3, '2026-11-20')).toBe('2026-11-03');
  });

  it('places a booking two months back in the month before last', () => {
    expect(calculateDemoBookedOn(2, 3, '2026-11-20')).toBe('2026-09-03');
  });

  it('crosses into the previous year when going back from January', () => {
    expect(calculateDemoBookedOn(2, 3, '2027-01-20')).toBe('2026-11-03');
  });

  it('moves a day after today back to today', () => {
    expect(calculateDemoBookedOn(0, 25, '2026-11-20')).toBe('2026-11-20');
  });
});

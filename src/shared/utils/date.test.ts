import { formatScheduleDate, isMonday } from './date';

describe('formatScheduleDate', () => {
  it('formats an ISO date as "<day> de <month>, <weekday>"', () => {
    expect(formatScheduleDate('2025-03-17')).toBe('17 de março, segunda-feira');
  });

  it('maps each weekday of the sample week', () => {
    expect(formatScheduleDate('2025-03-16')).toBe('16 de março, domingo');
    expect(formatScheduleDate('2025-03-22')).toBe('22 de março, sábado');
  });

  it('is timezone-stable (parses as a UTC calendar date)', () => {
    // A late-day ISO date must not roll back to the previous weekday.
    expect(formatScheduleDate('2025-12-01')).toBe(
      '1 de dezembro, segunda-feira',
    );
  });
});

describe('isMonday', () => {
  it('is true only for Mondays', () => {
    expect(isMonday('2025-03-17')).toBe(true);
    expect(isMonday('2025-03-16')).toBe(false);
    expect(isMonday('2025-03-18')).toBe(false);
  });
});

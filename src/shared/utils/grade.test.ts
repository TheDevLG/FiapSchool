import { formatAbsences, formatGrade } from './grade';

describe('formatGrade', () => {
  it('formats a grade with one decimal and a comma separator', () => {
    expect(formatGrade(9.5)).toBe('9,5');
    expect(formatGrade(8)).toBe('8,0');
    expect(formatGrade(7)).toBe('7,0');
  });

  it('shows a dash when the term has no grade yet', () => {
    expect(formatGrade(null)).toBe('-');
  });
});

describe('formatAbsences', () => {
  it('keeps zero absences visible', () => {
    expect(formatAbsences(0)).toBe('0');
    expect(formatAbsences(3)).toBe('3');
  });

  it('shows a dash when absences are not recorded yet', () => {
    expect(formatAbsences(null)).toBe('-');
  });
});

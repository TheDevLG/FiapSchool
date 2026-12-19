import { createJsonGuardianRepository } from '@/data/repositories/jsonGuardianRepository';
import type { Student } from '@/domain';

import { getDailyClasses, getScheduleDates } from './getDailyClasses';
import { getAvailableReportYears, getReportCard } from './getReportCard';

let rafael: Student;

beforeAll(async () => {
  const guardian = await createJsonGuardianRepository().authenticate(
    '96929456004',
    '123456',
  );
  rafael = guardian!.students[0]!;
});

describe('getDailyClasses', () => {
  it('returns classes for a day with lessons', () => {
    const classes = getDailyClasses(rafael, '2025-03-17');
    expect(classes).toHaveLength(6);
    expect(classes[0]).toEqual({
      startTime: '07:15',
      endTime: '08:00',
      subject: 'Matemática I',
    });
  });

  it('returns empty for a weekend day', () => {
    expect(getDailyClasses(rafael, '2025-03-16')).toEqual([]);
  });

  it('returns empty for a date outside the schedule', () => {
    expect(getDailyClasses(rafael, '1999-01-01')).toEqual([]);
  });

  it('lists every schedule date', () => {
    const dates = getScheduleDates(rafael);
    expect(dates).toHaveLength(7);
    expect(dates).toContain('2025-03-17');
  });
});

describe('getReportCard', () => {
  it('finds a report card by year', () => {
    expect(getReportCard(rafael, '2025')?.className).toBe('7EF');
  });

  it('returns null for a missing year', () => {
    expect(getReportCard(rafael, '2030')).toBeNull();
  });

  it('lists available years in source order', () => {
    expect(getAvailableReportYears(rafael)).toEqual(['2025', '2024']);
  });
});

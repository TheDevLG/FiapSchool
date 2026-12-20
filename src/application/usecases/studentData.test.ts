import { createJsonGuardianRepository } from '@/data/repositories/jsonGuardianRepository';
import { createJsonStudentRepository } from '@/data/repositories/jsonStudentRepository';
import type { ReportCard, ScheduleDay } from '@/domain';

import { getDailyClasses, getScheduleDates } from './getDailyClasses';
import { getAvailableReportYears, getReportCard } from './getReportCard';

let schedule: ScheduleDay[];
let reportCards: ReportCard[];

beforeAll(async () => {
  const guardian = await createJsonGuardianRepository().authenticate(
    '96929456004',
    '123456',
  );
  const rafaelRm = guardian!.students[0]!.rm;
  const studentRepository = createJsonStudentRepository();
  schedule = await studentRepository.getSchedule(rafaelRm);
  reportCards = await studentRepository.getReportCards(rafaelRm);
});

describe('getDailyClasses', () => {
  it('returns classes for a day with lessons', () => {
    const classes = getDailyClasses(schedule, '2025-03-17');
    expect(classes).toHaveLength(6);
    expect(classes[0]).toEqual({
      startTime: '07:15',
      endTime: '08:00',
      subject: 'Matemática I',
    });
  });

  it('returns empty for a weekend day', () => {
    expect(getDailyClasses(schedule, '2025-03-16')).toEqual([]);
  });

  it('returns empty for a date outside the schedule', () => {
    expect(getDailyClasses(schedule, '1999-01-01')).toEqual([]);
  });

  it('lists every schedule date', () => {
    const dates = getScheduleDates(schedule);
    expect(dates).toHaveLength(7);
    expect(dates).toContain('2025-03-17');
  });
});

describe('getReportCard', () => {
  it('finds a report card by year', () => {
    expect(getReportCard(reportCards, '2025')?.className).toBe('7EF');
  });

  it('returns null for a missing year', () => {
    expect(getReportCard(reportCards, '2030')).toBeNull();
  });

  it('lists available years in source order', () => {
    expect(getAvailableReportYears(reportCards)).toEqual(['2025', '2024']);
  });
});

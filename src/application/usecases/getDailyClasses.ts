import type { ClassSession, ScheduleDay } from '@/domain';

export function getDailyClasses(
  schedule: ScheduleDay[],
  date: string,
): ClassSession[] {
  const day = schedule.find(scheduleDay => scheduleDay.date === date);
  return day ? day.classes : [];
}

export function getScheduleDates(schedule: ScheduleDay[]): string[] {
  return schedule.map(day => day.date);
}

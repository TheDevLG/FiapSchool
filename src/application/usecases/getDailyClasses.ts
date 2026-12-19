import type { ClassSession, Student } from '@/domain';

export function getDailyClasses(
  student: Student,
  date: string,
): ClassSession[] {
  const day = student.schedule.find(scheduleDay => scheduleDay.date === date);
  return day ? day.classes : [];
}

export function getScheduleDates(student: Student): string[] {
  return student.schedule.map(day => day.date);
}

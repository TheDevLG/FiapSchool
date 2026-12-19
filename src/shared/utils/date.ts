import { strings } from '@/shared/strings/pt-BR';

const MONDAY = 1;

// Parses an ISO date ("2025-03-17") as a UTC calendar date, so the weekday is
// stable regardless of the device timezone.
function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year ?? 0, (month ?? 1) - 1, day ?? 1));
}

// "2025-03-17" -> "17 de março, segunda-feira".
export function formatScheduleDate(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  const dayOfMonth = date.getUTCDate();
  const monthName = strings.calendar.months[date.getUTCMonth()] ?? '';
  const weekdayName = strings.calendar.weekdays[date.getUTCDay()] ?? '';
  return `${dayOfMonth} de ${monthName}, ${weekdayName}`;
}

export function isMonday(isoDate: string): boolean {
  return parseIsoDate(isoDate).getUTCDay() === MONDAY;
}

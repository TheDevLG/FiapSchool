import type { ReportCard, Student } from '@/domain';

export function getReportCard(
  student: Student,
  year: string,
): ReportCard | null {
  return student.reportCards.find(card => card.year === year) ?? null;
}

export function getAvailableReportYears(student: Student): string[] {
  return student.reportCards.map(card => card.year);
}

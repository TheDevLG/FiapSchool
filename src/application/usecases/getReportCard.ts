import type { ReportCard } from '@/domain';

export function getReportCard(
  reportCards: ReportCard[],
  year: string,
): ReportCard | null {
  return reportCards.find(card => card.year === year) ?? null;
}

export function getAvailableReportYears(reportCards: ReportCard[]): string[] {
  return reportCards.map(card => card.year);
}

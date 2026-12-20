import type { ReportCard, ScheduleDay } from '@/domain/entities';

export type StudentRepository = {
  getSchedule(studentRm: number): Promise<ScheduleDay[]>;
  getReportCards(studentRm: number): Promise<ReportCard[]>;
};

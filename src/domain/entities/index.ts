export type ClassSession = {
  startTime: string;
  endTime: string;
  subject: string;
};

export type ScheduleDay = {
  /** ISO date, e.g. "2025-03-17". */
  date: string;
  classes: ClassSession[];
};

export type SubjectGrade = {
  name: string;
  /** null when the term has not been evaluated yet. */
  grade: number | null;
  absences: number | null;
};

export type Term = {
  number: number;
  subjects: SubjectGrade[];
};

export type ReportCard = {
  year: string;
  className: string;
  terms: Term[];
};

export type Student = {
  rm: number;
  className: string;
  period: string;
  firstName: string;
  lastName: string;
  schedule: ScheduleDay[];
  reportCards: ReportCard[];
};

export type Guardian = {
  id: number;
  cpf: string;
  email: string;
  firstName: string;
  lastName: string;
  students: Student[];
};

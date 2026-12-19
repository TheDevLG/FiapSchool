const EMPTY_VALUE = '-';

// 9.5 -> "9,5", 8 -> "8,0"; null (not evaluated yet) -> "-".
export function formatGrade(grade: number | null): string {
  if (grade === null) {
    return EMPTY_VALUE;
  }
  return grade.toFixed(1).replace('.', ',');
}

export function formatAbsences(absences: number | null): string {
  return absences === null ? EMPTY_VALUE : String(absences);
}

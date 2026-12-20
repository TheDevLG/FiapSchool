import type { StudentRepository } from '@/domain';
import { mapReportCards, mapSchedule } from '@/data/mappers/guardianMapper';
import { findStudentDtoByRm } from '@/data/sources/guardiansDataSource';
import { simulateNetwork } from '@/data/support/networkSimulation';

export function createJsonStudentRepository(): StudentRepository {
  return {
    getSchedule(studentRm) {
      return simulateNetwork(() => {
        const student = findStudentDtoByRm(studentRm);
        return student ? mapSchedule(student.agenda) : [];
      });
    },
    getReportCards(studentRm) {
      return simulateNetwork(() => {
        const student = findStudentDtoByRm(studentRm);
        return student ? mapReportCards(student.boletim) : [];
      });
    },
  };
}

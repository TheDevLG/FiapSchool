import type { AlunoDto, ResponsavelDto } from '@/data/dto/responsaveisDto';

import rawData from './responsaveis.json';

export function getGuardiansData(): ResponsavelDto[] {
  return rawData as unknown as ResponsavelDto[];
}

export function findStudentDtoByRm(studentRm: number): AlunoDto | null {
  for (const guardian of getGuardiansData()) {
    const student = guardian.alunos.find(aluno => aluno.rm === studentRm);
    if (student) {
      return student;
    }
  }
  return null;
}

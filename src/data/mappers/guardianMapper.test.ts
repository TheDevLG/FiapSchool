import type { ResponsavelDto } from '@/data/dto/responsaveisDto';

import { mapGuardian, mapReportCards, mapSchedule } from './guardianMapper';

const dto: ResponsavelDto = {
  id: 1,
  cpf: '96929456004',
  email: 'g@example.com',
  senha: 'secret',
  primeiroNome: 'Gustavo',
  sobrenome: 'da Silva',
  alunos: [
    {
      rm: 12567,
      turma: '7EF',
      periodo: 'Matutino',
      primeiroNome: 'Rafael',
      sobrenome: 'da Silva',
      agenda: [
        { dia: '2025-03-16', aulas: [] },
        {
          dia: '2025-03-17',
          aulas: [{ horario: '07:15 - 08:00', disciplina: 'Matemática I' }],
        },
      ],
      boletim: [
        {
          ano: '2025',
          turma: '7EF',
          trimestres: [
            {
              trimestre: 1,
              disciplinas: [{ nome: 'Arte', nota: 6.5, faltas: 2 }],
            },
            {
              trimestre: 2,
              disciplinas: [{ nome: 'Arte', nota: null, faltas: null }],
            },
          ],
        },
      ],
    },
  ],
};

describe('guardianMapper', () => {
  const guardian = mapGuardian(dto);
  const student = dto.alunos[0]!;
  const schedule = mapSchedule(student.agenda);
  const reportCards = mapReportCards(student.boletim);

  it('maps guardian fields and drops the password', () => {
    expect(guardian.firstName).toBe('Gustavo');
    expect(guardian).not.toHaveProperty('senha');
    expect(guardian).not.toHaveProperty('password');
  });

  it('keeps the student identity free of schedule and report data', () => {
    expect(guardian.students[0]).not.toHaveProperty('schedule');
    expect(guardian.students[0]).not.toHaveProperty('reportCards');
  });

  it('splits "horario" into start and end time', () => {
    expect(schedule[1]!.classes[0]).toEqual({
      startTime: '07:15',
      endTime: '08:00',
      subject: 'Matemática I',
    });
  });

  it('preserves null grades for unevaluated terms', () => {
    expect(reportCards[0]!.terms[1]!.subjects[0]).toEqual({
      name: 'Arte',
      grade: null,
      absences: null,
    });
  });

  it('keeps empty days as empty class lists', () => {
    expect(schedule[0]!.classes).toEqual([]);
  });

  it('orders report cards by year, most recent first', () => {
    const outOfOrder = mapReportCards([
      { ano: '2023', turma: '5EF', trimestres: [] },
      { ano: '2025', turma: '7EF', trimestres: [] },
      { ano: '2024', turma: '6EF', trimestres: [] },
    ]);
    expect(outOfOrder.map(card => card.year)).toEqual(['2025', '2024', '2023']);
  });
});

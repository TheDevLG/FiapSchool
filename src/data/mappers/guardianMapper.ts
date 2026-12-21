import type {
  ClassSession,
  Guardian,
  ReportCard,
  ScheduleDay,
  Student,
  SubjectGrade,
  Term,
} from '@/domain/entities';
import type {
  AgendaDiaDto,
  AlunoDto,
  AulaDto,
  BoletimAnoDto,
  DisciplinaDto,
  ResponsavelDto,
  TrimestreDto,
} from '@/data/dto/responsaveisDto';

function mapClassSession(dto: AulaDto): ClassSession {
  // "07:15 - 08:00" -> { startTime, endTime }
  const [startTime = '', endTime = ''] = dto.horario.split(' - ');
  return {
    startTime: startTime.trim(),
    endTime: endTime.trim(),
    subject: dto.disciplina,
  };
}

function mapScheduleDay(dto: AgendaDiaDto): ScheduleDay {
  return { date: dto.dia, classes: dto.aulas.map(mapClassSession) };
}

export function mapSchedule(dtos: AgendaDiaDto[]): ScheduleDay[] {
  return dtos.map(mapScheduleDay);
}

function mapSubjectGrade(dto: DisciplinaDto): SubjectGrade {
  return { name: dto.nome, grade: dto.nota, absences: dto.faltas };
}

function mapTerm(dto: TrimestreDto): Term {
  return {
    number: dto.trimestre,
    subjects: dto.disciplinas.map(mapSubjectGrade),
  };
}

function mapReportCard(dto: BoletimAnoDto): ReportCard {
  return {
    year: dto.ano,
    className: dto.turma,
    terms: dto.trimestres.map(mapTerm),
  };
}

export function mapReportCards(dtos: BoletimAnoDto[]): ReportCard[] {
  // Most recent year first, so the default report card and the year dropdown do
  // not depend on the source ordering.
  return dtos
    .map(mapReportCard)
    .sort((first, second) => Number(second.year) - Number(first.year));
}

function mapStudent(dto: AlunoDto): Student {
  return {
    rm: dto.rm,
    className: dto.turma,
    period: dto.periodo,
    firstName: dto.primeiroNome,
    lastName: dto.sobrenome,
  };
}

// Drops the password; it must not reach the domain.
export function mapGuardian(dto: ResponsavelDto): Guardian {
  return {
    id: dto.id,
    cpf: dto.cpf,
    email: dto.email,
    firstName: dto.primeiroNome,
    lastName: dto.sobrenome,
    students: dto.alunos.map(mapStudent),
  };
}

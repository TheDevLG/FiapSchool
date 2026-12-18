export type DisciplinaDto = {
  nome: string;
  nota: number | null;
  faltas: number | null;
};

export type TrimestreDto = {
  trimestre: number;
  disciplinas: DisciplinaDto[];
};

export type BoletimAnoDto = {
  ano: string;
  turma: string;
  trimestres: TrimestreDto[];
};

export type AulaDto = {
  horario: string;
  disciplina: string;
};

export type AgendaDiaDto = {
  dia: string;
  aulas: AulaDto[];
};

export type AlunoDto = {
  rm: number;
  turma: string;
  periodo: string;
  primeiroNome: string;
  sobrenome: string;
  agenda: AgendaDiaDto[];
  boletim: BoletimAnoDto[];
};

export type ResponsavelDto = {
  id: number;
  cpf: string;
  email: string;
  senha: string;
  primeiroNome: string;
  sobrenome: string;
  alunos: AlunoDto[];
};

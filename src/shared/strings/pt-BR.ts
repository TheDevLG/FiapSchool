// All user-facing (pt-BR) text lives here — nowhere else.
export const strings = {
  login: {
    cpfLabel: 'CPF',
    passwordLabel: 'SENHA',
    submit: 'FAZER LOGIN',
    invalidCpf: 'Digite um CPF válido.',
    invalidCredentials: 'Usuário ou senha inválida.\nPode tentar novamente?',
  },
  common: {
    logout: 'SAIR',
    switchProfile: 'TROCAR PERFIL',
    greeting: 'Olá,',
    studentInfo: (className: string, rm: number, period: string) =>
      `${className} - RM ${rm} - ${period}`,
    loadError: 'Não foi possível carregar os dados.\nTente novamente?',
    retry: 'TENTAR NOVAMENTE',
    exitHint: 'Pressione voltar novamente para sair do aplicativo',
  },
  tabs: {
    schedule: 'AGENDA',
    report: 'BOLETIM',
  },
  studentPicker: {
    close: 'FECHAR',
    title: 'Escolha o perfil \nque você quer visualizar',
  },
  noStudents: {
    title: 'Nenhum aluno vinculado',
    message:
      'Não encontramos alunos vinculados a este perfil.\nFale com a secretaria da escola.',
  },
  classes: {
    emptyDay: 'Sem aulas neste dia',
  },
  report: {
    gradeLabel: 'Nota:',
    absencesLabel: 'Faltas:',
    term: (number: number) => `${number}º TRIMESTRE`,
  },
  calendar: {
    months: [
      'janeiro',
      'fevereiro',
      'março',
      'abril',
      'maio',
      'junho',
      'julho',
      'agosto',
      'setembro',
      'outubro',
      'novembro',
      'dezembro',
    ],
    weekdays: [
      'domingo',
      'segunda-feira',
      'terça-feira',
      'quarta-feira',
      'quinta-feira',
      'sexta-feira',
      'sábado',
    ],
  },
} as const;

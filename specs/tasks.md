# Tarefas — FIAP School App

> Quebra de execução mapeada em **branches → PRs**. Ordem pensada para desbloquear
> as telas o quanto antes. Cada item vira 1+ commit atômico (ver
> `.dev-notes/COMMIT_JOURNAL.md`, fora do repo).

Legenda: `[ ]` a fazer · `[~]` em andamento · `[x]` concluído.

## PR 1 — `chore/project-setup`

- [x] Scaffold RN CLI + TypeScript
- [x] ESLint/Prettier/TS strict, Husky + lint-staged + commitlint
- [x] Path aliases (babel module-resolver + tsconfig paths)
- [x] Estrutura de pastas (domain/data/application/presentation/shared)
- [x] Docs de SDD + `AGENTS.md`/`CLAUDE.md` + `.claude/`

## PR 2 — `feat/design-system`

- [x] Fonte Montserrat embarcada
- [x] Tema Restyle a partir de `tokens.json` (colors, textVariants, spacing, radii)
- [x] Componentes base (Box, Text, Button, Screen, Icon a partir dos SVGs)
- [x] Tokens de animação (durations/easings)

## PR 3 — `feat/data-layer`

- [x] Entidades de domínio + interfaces de repositório
- [x] Fonte JSON + DTOs + mappers
- [x] Use-cases: authenticate, getDailyClasses, getReportCard
- [x] Testes de mappers e use-cases

## PR 4 — `feat/auth-login`

- [x] Store de auth (RTK) + persistência MMKV
- [x] Máscara + validação de CPF (zod) com testes
- [x] LoginScreen pixel-perfect + estados (inicial/preenchido/erro/loading)
- [x] Gating de navegação por sessão

## PR 5 — `feat/app-shell`

- [x] RootNavigator (auth vs app)
- [x] Cabeçalho compartilhado (variações trocar/sair) + tab bar
- [x] Modal de troca de aluno fora das tabs

## PR 6 — `feat/classes-screen`

- [x] Dropdown de dia (semana) + default segunda-feira
- [x] Lista de aulas (horário + disciplina)
- [x] Estado vazio "Sem aulas neste dia"
- [x] Animações (dropdown, lista)

## PR 7 — `feat/report-card`

- [x] Dropdown de ano/turma (condicional ao dado)
- [x] Acordeão trimestre → disciplina → nota/faltas
- [x] Render "-" para null; disciplinas dinâmicas
- [x] Bônus: navegação entre anos

## PR 8 — `feat/student-picker`

- [x] Lista de alunos do responsável + seleção (borda primária)
- [x] Voltar à tela anterior; ocultar quando 1 aluno

## PR 9 — `chore/polish-and-docs`

- [x] Cenários de erro (responsável sem alunos)
- [x] Acessibilidade e revisão de pixel-perfect tela a tela
- [x] README (setup Android/iOS, prints/vídeo, coverage)
- [x] README: seção "Abordagem de SDD" — por que SDD enxuto e sem spec/plan por feature
- [x] Splash screen (bônus) e extras se houver tempo

## PR 10 — `feat/async-loading-level-1`

- [x] `StudentRepository` (getSchedule/getReportCards) + impl JSON com latência
      simulada na borda
- [x] `studentDataSlice` (thunks + `status` por recurso), não persistido
- [x] `AsyncContent` (loading/erro/retry) em AGENDA e BOLETIM
- [x] Testes do slice (pending/fulfilled/rejected)

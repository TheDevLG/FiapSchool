# Tarefas — FIAP School App

> Quebra de execução mapeada em **branches → PRs**. Ordem pensada para desbloquear
> as telas o quanto antes. Cada item vira 1+ commit atômico (ver
> `.dev-notes/COMMIT_JOURNAL.md`, fora do repo).

Legenda: `[ ]` a fazer · `[~]` em andamento · `[x]` concluído.

## PR 1 — `chore/project-setup`

- [ ] Scaffold RN CLI + TypeScript
- [ ] ESLint/Prettier/TS strict, Husky + lint-staged + commitlint
- [ ] Path aliases (babel module-resolver + tsconfig paths)
- [ ] Estrutura de pastas (domain/data/application/presentation/shared)
- [ ] Docs de SDD + `AGENTS.md`/`CLAUDE.md` + `.claude/`

## PR 2 — `feat/design-system`

- [ ] Fonte Montserrat embarcada
- [ ] Tema Restyle a partir de `tokens.json` (colors, textVariants, spacing, radii)
- [ ] Componentes base (Box, Text, Button, Screen, Icon a partir dos SVGs)
- [ ] Tokens de animação (durations/easings)

## PR 3 — `feat/data-layer`

- [ ] Entidades de domínio + interfaces de repositório
- [ ] Fonte JSON + DTOs + mappers
- [ ] Use-cases: authenticate, getDailyClasses, getReportCard
- [ ] Testes de mappers e use-cases

## PR 4 — `feat/auth-login`

- [ ] Store de auth (RTK) + persistência MMKV
- [ ] Máscara + validação de CPF (zod) com testes
- [ ] LoginScreen pixel-perfect + estados (inicial/preenchido/erro/loading)
- [ ] Gating de navegação por sessão

## PR 5 — `feat/app-shell`

- [ ] RootNavigator (auth vs app)
- [ ] Cabeçalho compartilhado (variações trocar/sair) + tab bar
- [ ] Modal de troca de aluno fora das tabs

## PR 6 — `feat/classes-screen`

- [ ] Dropdown de dia (semana) + default segunda-feira
- [ ] Lista de aulas (horário + disciplina)
- [ ] Estado vazio "Sem aulas neste dia"
- [ ] Animações (dropdown, lista)

## PR 7 — `feat/report-card`

- [ ] Dropdown de ano/turma (condicional ao dado)
- [ ] Acordeão trimestre → disciplina → nota/faltas
- [ ] Render "-" para null; disciplinas dinâmicas
- [ ] Bônus: navegação entre anos

## PR 8 — `feat/student-picker`

- [ ] Lista de alunos do responsável + seleção (borda primária)
- [ ] Voltar à tela anterior; ocultar quando 1 aluno

## PR 9 — `chore/polish-and-docs`

- [ ] Cenários de erro (responsável sem alunos)
- [ ] Acessibilidade e revisão de pixel-perfect tela a tela
- [ ] README (setup Android/iOS, prints/vídeo, coverage)
- [ ] README: seção "Abordagem de SDD" — por que SDD enxuto e sem spec/plan por feature
- [ ] Splash screen (bônus) e extras se houver tempo

## PR 10 — `feat/async-loading-level-1`

- [ ] `StudentRepository` (getSchedule/getReportCards) + impl JSON com latência
      simulada na borda
- [ ] `studentDataSlice` (thunks + `status` por recurso), não persistido
- [ ] `AsyncContent` (loading/erro/retry) em AGENDA e BOLETIM
- [ ] Testes do slice (pending/fulfilled/rejected)

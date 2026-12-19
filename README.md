# FIAP School

App React Native (CLI) em que **responsáveis** acompanham a **agenda de aulas** e o
**boletim** de seus alunos. Login por **CPF + senha**, troca de perfil quando o
responsável tem mais de um aluno, e um visual **pixel-perfect** a partir do Figma.

Projeto desenvolvido sob **Spec-Driven Development** — a especificação vive em
[`specs/`](specs/) (`constitution.md` → `spec.md` → `plan.md` → `tasks.md`).

## Stack

- **React Native 0.89** (CLI) + **React 19**, New Architecture (Fabric/bridgeless, Hermes)
- **TypeScript** em modo `strict` (sem `any`), imports por alias `@/…`
- **Redux Toolkit** + **redux-persist** sobre **react-native-mmkv** (persistência da sessão)
- **@shopify/restyle** (tema e componentes `Box`/`Text` tipados por token)
- **React Navigation** (native-stack + bottom-tabs)
- **Reanimated** para animação em todas as telas (apenas `transform`/`opacity`)
- **Jest** + React Native Testing Library

## Arquitetura

Clean Architecture *light*, com dependências apontando sempre para dentro:

```
src/
  domain/        entidades e interfaces de repositório (sem dependências de framework)
  data/          datasource JSON, DTOs, mappers, repositórios, storage (MMKV)
  application/   casos de uso (ex.: autenticar responsável)
  presentation/  UI: telas por feature, componentes, navegação, store, tema
  shared/        strings (pt-BR) e utilitários puros (datas, notas)
```

Regras de ouro: a UI **nunca** lê o JSON direto — sempre via interface de repositório;
o CPF é comparado **sem máscara**; todo texto de interface fica centralizado em
[`src/shared/strings`](src/shared/strings/pt-BR.ts).

## Como rodar

> **Plataforma de desenvolvimento/validação:** Android. iOS é escrito de forma
> compatível, mas só compila no macOS (ver [`specs/plan.md`](specs/plan.md) §8).

```bash
yarn install
yarn start            # Metro
yarn android          # emulador/dispositivo Android
yarn ios              # apenas macOS (cd ios && pod install antes, se aplicável)
```

Credenciais de exemplo (dados em [`src/data/sources/responsaveis.json`](src/data/sources/responsaveis.json)):

| Responsável        | CPF              | Senha    | Alunos |
| ------------------ | ---------------- | -------- | ------ |
| dois alunos        | `969.294.560-04` | `123456` | 2      |
| um aluno           | `508.795.670-07` | `987654` | 1      |

## Funcionalidades

- **Login** por CPF + senha, com validação de CPF e sessão persistida entre aberturas.
- **Splash** animado na abertura (logo com fade/scale).
- **Seleção de perfil** quando há mais de um aluno (modal) — forçada na primeira vez.
- **Agenda**: dropdown de dia da semana (padrão segunda-feira) e lista de aulas com
  horário e disciplina; estado vazio para dias sem aula.
- **Boletim**: dropdown de ano/turma e acordeões de trimestre → disciplina, com nota e
  faltas (traço quando ainda não avaliado).
- **Sem alunos vinculados**: tela dedicada em vez de uma lista vazia.
- Animação de entrada escalonada e acessibilidade (papéis/estados para leitores de tela).

## Qualidade

```bash
yarn typecheck        # tsc --noEmit
yarn lint             # ESLint
yarn test             # Jest (9 suítes, 45 testes)
yarn test:coverage    # relatório HTML em coverage/lcov-report/index.html
```

Cobertura de testes concentrada no núcleo de lógica (casos de uso, mappers, slices do
Redux e utilitários de data/nota) — as camadas onde um bug passaria despercebido.

## Fonte de design

Export do Figma em `_design-export/` (fora do app, não versionado): tokens, specs por
tela, resoluções de divergência de pixel (`inconsistencias.json`), ícones e PNGs de
referência de cada estado. Os tokens do tema derivam desse export.

## Convenções

Detalhadas em [`AGENTS.md`](AGENTS.md) e [`specs/constitution.md`](specs/constitution.md):
código, comentários e commits em **inglês**; UI em **pt-BR**; Conventional Commits;
valores de layout sempre a partir de tokens do tema.

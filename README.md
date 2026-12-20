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

Clean Architecture _light_, com dependências apontando sempre para dentro:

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

Passo a passo a partir de um clone limpo do repositório.

### Pré-requisitos

- **Node** ≥ 22.11 e **Yarn** (o projeto fixa o Yarn 3.6.4 via `packageManager`;
  rode `corepack enable` para usá-lo automaticamente)
- **JDK 17**
- **Android:** Android Studio com o SDK, e um emulador aberto **ou** um dispositivo
  físico com a depuração USB ativada
- **iOS:** macOS com **Xcode** (e as Command Line Tools) e **Ruby + Bundler + CocoaPods**

### 1. Instalar as dependências

```bash
corepack enable        # garante o Yarn 3.6.4 do projeto
yarn install
```

### 2a. Android

```bash
# com um emulador aberto ou um dispositivo conectado:
yarn android
```

O Metro sobe junto. Para iniciá-lo à parte, rode `yarn start` em outro terminal.

### 2b. iOS (macOS)

```bash
# instala os pods nativos (primeira vez e sempre que mudar dependências nativas)
bundle install
cd ios && bundle exec pod install && cd ..

# sobe o app no simulador (ou dispositivo):
yarn ios
```

Credenciais de exemplo (dados em [`src/data/sources/responsaveis.json`](src/data/sources/responsaveis.json)):

| Responsável | CPF              | Senha    | Alunos |
| ----------- | ---------------- | -------- | ------ |
| dois alunos | `969.294.560-04` | `123456` | 2      |
| um aluno    | `508.795.670-07` | `987654` | 1      |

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
yarn test             # Jest (9 suítes, 46 testes)
yarn test:coverage    # relatório HTML em coverage/lcov-report/index.html
```

Cobertura de testes concentrada no núcleo de lógica (casos de uso, mappers, slices do
Redux e utilitários de data/nota) — as camadas onde um bug passaria despercebido.

## Fonte de design

Export do Figma em `_design-export/` (fora do app, não versionado): tokens, specs por
tela, resoluções de divergência de pixel (`inconsistencias.json`), ícones e PNGs de
referência de cada estado. Os tokens do tema derivam desse export.

## Decisões além do escopo

Escolhas conscientes que vão além dos requisitos da spec, com o porquê.

### Sem backend real (dados assíncronos simulados)

**Decisão:** agenda e boletim são buscados sob demanda atrás de um repositório
assíncrono, com latência simulada na borda da camada de dados — sem backend hospedado.

**Por quê:** o foco do desafio é React Native e arquitetura; uma rede real durante a
avaliação seria risco (offline, host fora do ar), não ganho. A interface de repositório
torna a troca por uma fonte HTTP uma mudança isolada, e o tratamento de
loading/erro/retry já fica pronto e testado para esse momento.

**Ref:** PR #17

### Figma MCP para extração de design

**Decisão:** o **MCP oficial do Figma** foi usado para ler specs, medidas e tokens de
cada tela diretamente do arquivo de design.

**Por quê:** ajuste **pixel-perfect** mais rápido e preciso a partir da fonte —
comparando o render no device com a referência e conferindo medidas na origem —
reduzindo divergências entre design e código.

### SDD enxuto, sem o GitHub Spec Kit

**Decisão:** mantivemos um SDD caseiro (`constitution` → `spec` → `plan` →
`tasks`) em vez de adotar o GitHub Spec Kit.

**Por quê:** para um app deste tamanho, o CLI e o boilerplate do framework seriam
desproporcionais; preservamos a mesma disciplina de forma enxuta. Foi decisão
consciente — conhecemos a ferramenta —, não desconhecimento.

## Decisões de produto

- **Espaçamento título → dropdown padronizado entre Agenda e Boletim.** O Figma trazia
  valores diferentes para o espaço entre o nome da tela (AGENDA / BOLETIM) e o dropdown
  logo abaixo. Optamos por padronizar as duas telas pelo valor do Boletim, em nome da
  consistência visual. Numa situação real, levaríamos essa divergência ao time de UI/UX
  para confirmar o espaçamento pretendido, em vez de decidir unilateralmente.

## Convenções

Detalhadas em [`AGENTS.md`](AGENTS.md) e [`specs/constitution.md`](specs/constitution.md):
código, comentários e commits em **inglês**; UI em **pt-BR**; Conventional Commits;
valores de layout sempre a partir de tokens do tema.

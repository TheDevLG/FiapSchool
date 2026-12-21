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
- **Android:** Android Studio com o SDK (com `ANDROID_HOME` e o `platform-tools`
  no `PATH`), e um emulador aberto **ou** um dispositivo físico com a **depuração
  USB ou sem fio** (Android 11+) ativada
- **iOS:** macOS com **Xcode** (e as Command Line Tools) e **Ruby + Bundler + CocoaPods**

> Detalhes do ambiente nativo (Android SDK e variáveis, Watchman no macOS) seguem o
> guia oficial do React Native: <https://reactnative.dev/docs/set-up-your-environment>.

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

> Num dispositivo físico, confirme a conexão com `adb devices` antes do `yarn android`.
> Para depuração sem fio (Android 11+): no Android Studio, use _Pair Devices Using Wi-Fi_
> (parear por QR code, sem terminal); ou, por linha de comando, `adb pair <ip>:<porta>`;
> ou, conectado via USB uma vez, `adb tcpip 5555` e `adb connect <ip-do-aparelho>:5555`.

### 2b. iOS (macOS)

```bash
# instala os pods nativos (primeira vez e sempre que mudar dependências nativas)
bundle install
cd ios && bundle exec pod install && cd ..

# sobe o app no simulador (ou dispositivo):
yarn ios
```

Como no Android, o Metro sobe junto com o `yarn ios`.

> Para rodar num iPhone físico, abra o workspace gerado pelo `pod install` no Xcode
> e selecione um time em _Signing & Capabilities_ (no simulador não é necessário).

> Se um build do iOS falhar por cache, `yarn ios:clear-prebuild-caches` limpa o
> cache do React Native antes de tentar de novo.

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
yarn validate         # typecheck + lint + test:coverage (gate completo, rode antes do PR)
yarn typecheck        # tsc --noEmit
yarn lint             # ESLint
yarn lint:fix         # ESLint com correção automática
yarn test             # Jest (12 suítes, 59 testes)
yarn test:coverage    # cobertura + piso de 70%; relatório HTML em coverage/lcov-report/index.html
```

Cobertura de testes concentrada no núcleo de lógica (casos de uso, mappers, slices do
Redux, view-models e utilitários de data/nota) — as camadas onde um bug passaria
despercebido. Sobre esse recorte, o `test:coverage` aplica uma catraca contra regressão:
**70% de branches** — a métrica mais rígida, que garante que os dois lados de cada
decisão foram testados — e um piso secundário de 60% em statements/funcs/lines. Telas e
componentes de apresentação ficam fora da conta. O escopo exato está em
`collectCoverageFrom` (`jest.config.js`).

Hooks de Git (via Husky) mantêm o padrão sem esforço manual: no **pre-commit**,
`lint-staged` roda ESLint `--fix` e Prettier nos arquivos em stage; no **commit-msg**,
`commitlint` valida a mensagem no formato Conventional Commits.

Na nuvem, um workflow de **GitHub Actions** (`.github/workflows/ci.yml`) roda o mesmo
`yarn validate` (typecheck + lint + `test:coverage`, incluindo o piso de cobertura) a
cada push na `main` e em todo pull request — o backstop que continua valendo mesmo se
alguém pular os hooks locais com `--no-verify`. O job usa Node 22 e Corepack (que
resolve o Yarn Berry versionado no repo) e faz cache do Yarn entre execuções.

## Fonte de design

Export do Figma em `_design-export/` (fora do app, versionado como referência): tokens, specs por
tela, resoluções de divergência de pixel (`inconsistencias.json`), ícones e PNGs de
referência de cada estado. Os tokens do tema derivam desse export.

## Decisões além do escopo

Escolhas conscientes que vão além dos requisitos da spec, com o porquê.

### Sem backend real (dados assíncronos simulados)

**Decisão:** agenda e boletim são buscados sob demanda atrás de um repositório
assíncrono, com latência simulada na borda da camada de dados — sem backend hospedado.

**Por quê:** o foco do desafio é React Native e arquitetura; uma rede real durante a
avaliação seria risco (offline, host fora do ar). A interface de repositório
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
desproporcionais; preservamos a mesma disciplina de forma enxuta.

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

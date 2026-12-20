# Plano Técnico — FIAP School App

> Arquitetura, stack e decisões com justificativa. Deriva de `constitution.md`
> e `spec.md`.

## 1. Stack

| Camada     | Escolha                                              | Justificativa                                                            |
| ---------- | ---------------------------------------------------- | ------------------------------------------------------------------------ |
| Base       | **React Native CLI + TypeScript**                    | Obrigatório                                                              |
| Tema/UI    | **Restyle**                                          | Obrigatório; tokens espelham o Figma                                     |
| Estado     | **Redux Toolkit** (slices estilo _ducks_)            | Padrão atual do Redux; menos boilerplate; bom sinal de senioridade       |
| Sessão     | **redux-persist + react-native-mmkv**                | Persistência rápida → "manter sessão ao reabrir"                         |
| Navegação  | **React Navigation** (native-stack + bottom-tabs)    | Padrão de mercado                                                        |
| Animação   | **Reanimated 4** (+ Gesture Handler)                 | UI thread = fluido; v4 é a linha alinhada ao New Architecture do RN 0.89 |
| Formulário | **react-hook-form + zod**                            | Validação testável de login/CPF                                          |
| Testes     | **Jest + React Native Testing Library**              | Unit + componente; coverage HTML nativo                                  |
| Qualidade  | ESLint + Prettier + Husky + lint-staged + commitlint | Padrão + Conventional Commits garantidos                                 |

## 2. Arquitetura (Clean leve + SOLID pragmático)

Regra da dependência: as setas apontam **para dentro**; o domínio não conhece
RN, navegação nem fonte de dados.

```
src/
  domain/        Entidades + INTERFACES de repositório (TS puro, sem RN)
  data/          Implementações (JSON), DTOs e mappers
  application/   Use-cases explícitos p/ demonstrar o padrão
                 (authenticateGuardian, getDailyClasses, getReportCard)
  presentation/  features/ (telas, componentes, slices RTK), theme, navigation
  shared/        componentes Restyle, hooks, utils, strings pt-BR
```

- **SOLID:** `O/L/I/D` materializam-se na camada de dados (interfaces de
  repositório + injeção da implementação JSON na borda). `S` guia a quebra de
  componentes/hooks.
- **Clean leve:** mantemos **2–3 use-cases nomeados** para evidenciar o
  conceito; o restante da orquestração vive em hooks de feature. Evitamos
  classes `UseCase` para cada ação (seria over-engineering neste escopo).

## 3. Estado (Redux Toolkit, ducks)

- `authSlice` — responsável logado + status de autenticação (persistido).
- `studentSlice` — aluno selecionado + ano selecionado no boletim.
- `studentDataSlice` — agenda/boletim do aluno, buscados **sob demanda** via
  `StudentRepository` (`createAsyncThunk` + `status` por recurso). Latência
  simulada na borda (nível 1); loading/erro/retry prontos. **Não** persistido →
  re-busca ao reabrir.
- Persistência: apenas `authSlice` (e o aluno selecionado) via redux-persist
  com storage MMKV.

## 4. Navegação

- **RootNavigator (stack):** decide por `isAuthenticated`.
  - `Auth` → `LoginScreen`.
  - `App` (stack) → `MainTabs` (AGENDA, BOLETIM) + `StudentPickerScreen`
    apresentada como **modal fora das tabs** (volta à tela anterior ao fechar).

## 5. Tema / Restyle (pixel-perfect)

- Tokens derivados **1:1** de `_design-export/.../tokens.json`:
  - `colors` (dark): background `#000`, surface `#262626`, surfaceElevated
    `#4D4D4D`, primary `#29F4D5`, texto `#FFF`, etc.
  - `textVariants` (Montserrat 400/500/600/700, tamanhos 10→32,
    `measuredLineHeight` do Figma).
  - `spacing` (escala 4/8/10/12/16/20/24/32), `borderRadii` (card 8, bullet 10).
- **Base 414dp**; usar helper de escala só onde necessário, respeitando
  safe-area insets (o design não inclui status bar — ver `inconsistencias.json`).
- **Dark only** (o design não tem variante clara).

## 6. Animações

- "Linguagem" de movimento com **durations/easings tokenizados** (coesão).
- Alvos: entrada de telas; abrir/fechar dropdown de dia e ano; expandir/colapsar
  acordeões do boletim (layout animation); feedback de toque; stagger das listas;
  transição da seleção de aluno.
- Regra: só `transform`/`opacity`; medir fluidez (60fps) no Android real.

## 7. Testes

- Unit: máscara/validação de CPF, mappers do repositório, selectors/use-cases,
  reducers dos slices.
- Componente: lógica condicional do cabeçalho (trocar perfil/sair), estado
  vazio de aulas, render de "-" no boletim.
- `yarn test:coverage` → relatório HTML com barras (`coverage/lcov-report`).

## 8. Plataformas

- **Android:** JDK 17 + Android SDK.
- **iOS:** macOS com Xcode e CocoaPods (`bundle exec pod install` em `ios/`).
  Código escrito **iOS-correto** (sem API só-Android; Pods/Info.plist
  configurados). Passo a passo completo no `README.md`.

## 9. Decisões e trade-offs

- **JSON como fonte de verdade** (não Firebase): garante login por **CPF**
  (Firebase Auth é e-mail) e **zero setup** para quem avalia. A abstração de
  repositório deixa a troca por API/Firebase óbvia — demonstração sem custo.
- **Carregamento assíncrono (nível 1):** o `StudentRepository` é assíncrono com
  latência simulada na borda, exercitando loading/erro/retry de forma honesta.
  Trocar o JSON por HTTP (nível 2) não toca nada acima do repositório. Sem
  backend real: dependência de rede na avaliação seria risco, não ganho.
- **SDD caseiro espelhando o Spec Kit** (constitution/spec/plan/tasks) em vez do
  CLI do Spec Kit: para um app pequeno, a cerimônia/boilerplate do framework é
  desproporcional. Conhecemos a ferramenta; foi decisão consciente, não
  desconhecimento.
- **Sem spec/plan por feature:** o escopo é pequeno e fechado (poucas telas bem
  definidas). Os requisitos por tela já vivem na spec central (`spec.md` §3) e o
  design de cada tela vem pronto do Figma (`_design-export/*.json`, fonte viva).
  Um par spec/plan por feature apenas duplicaria isso e criaria documentos que
  envelhecem e divergem do código — mais manutenção, menos valor. Preferimos um
  conjunto pequeno de documentos vivos, com rastreabilidade pela tabela de
  `spec.md` e por `tasks.md`. (Resumido também no README, para o avaliador.)
- **Clean/SOLID leves:** o suficiente para demonstrar domínio sem
  over-engineering (risco de parecer "cargo cult" num app deste tamanho).
- **Dark only:** o Figma não define tema claro; criá-lo arriscaria o
  pixel-perfect sem ganho.
- **Reanimated 4 sem Moti:** o RN 0.89 (New Architecture) resolve o Reanimated 4,
  cuja compatibilidade com o Moti ainda é instável. A API declarativa da v4
  (entering/exiting, layout animations, `useAnimatedStyle`) cobre o que
  precisamos, sem a dependência extra nem risco de build.

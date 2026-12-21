# AGENTS.md

Guia **agnóstico de agente/ferramenta** para contribuir neste repositório.
Qualquer assistente de IA (ou pessoa) deve ler este arquivo antes de editar.
É a **fonte de verdade** das convenções; o `CLAUDE.md` apenas o importa.

## Projeto

App React Native (CLI) em que responsáveis acompanham **aulas** e **boletim**
de seus alunos. Desenvolvido sob **Spec-Driven Development** — leia, nesta ordem:
`specs/constitution.md` → `specs/spec.md` → `specs/plan.md` → `specs/tasks.md`.

## Como rodar (após o scaffold)

```bash
yarn install
yarn android          # emulador/dispositivo Android
yarn ios              # simulador/dispositivo iOS (macOS; `pod install` em ios/ antes)
yarn start            # Metro
yarn lint             # ESLint
yarn typecheck        # tsc --noEmit
yarn test             # Jest
yarn test:coverage    # relatório HTML em coverage/lcov-report/index.html
```

> **Plataformas:** Android e iOS suportados. iOS requer macOS com Xcode e CocoaPods
> (padrão do React Native) — passo a passo completo no `README.md` (ver `specs/plan.md` §8).

## Convenções (resumo; detalhes em `specs/constitution.md`)

- **Idioma:** código, comentários e commits em **inglês**; texto de UI em
  **pt-BR**, centralizado em `src/shared/strings`.
- **Commits:** Conventional Commits, 1 linha imperativa, **sem assinatura de IA**.
- **Branches/PRs:** feature branches → PR; `main` estável.
- **TypeScript `strict`**, sem `any`. Nomes explicativos (sem variáveis de 1–3
  letras). Imports por **alias** `@/...`.
- **Comentários:** evitar. O código e os nomes se explicam. Comentar só o que o
  código não consegue dizer: o _porquê_ de uma decisão não óbvia, um workaround,
  uma referência externa (ex.: `inconsistencias.json`) ou uma invariante sutil.
  Nada de banners de seção, JSDoc redundante ou comentário que repita o nome.
- **Pixel-perfect:** valores vêm de tokens do tema (nunca números soltos).
- **Animação** em todas as telas, só `transform`/`opacity` (Reanimated).
- **Dados:** sempre via **interface de repositório**; nunca ler o JSON direto na
  UI. CPF é comparado sem máscara.

## Estrutura de tela/componente

Padrão de organização para telas e componentes (referência:
`src/presentation/features/auth/LoginScreen.tsx`).

**Ordem do módulo:** imports (externos → alias `@/` → relativos → assets) →
constantes → types → componente → `styles`. Sub-componentes reutilizáveis saem
para arquivo próprio (não ficam aninhados na tela).

**Ordem do corpo do componente:**

1. Hooks de navegação/rota
2. Hooks de store (`useAppDispatch`, selectors)
3. Hooks customizados (view-models)
4. `useState`
5. `useRef`
6. `useEffect`
7. Valores derivados
8. Handlers / callbacks
9. Guards (early returns)
10. `return` (JSX)

> É um _default_. Quando há dependência real de dados — um hook/efeito que
> consome um valor derivado — a dependência ganha e o consumidor vem logo após
> o derivado (ex.: `useKeyboardLift` consome `errorMessage` no Login).

**Extrair vs. inline:** extrair quando isola uma primitiva de UI reutilizável
(`LabeledField`) ou mecânica intrincada atrás de uma intenção nomeada
(`useKeyboardLift`, em `src/presentation/hooks/`). Não extrair por extrair: a
lógica de form que _é_ a própria tela fica inline. Hook utilitário de UI →
`presentation/hooks/`; componente usado por uma só feature → co-localizado na
feature, promovido a `components/` só quando um segundo consumidor aparecer.

## Fonte de design

Export do Figma em `_design-export/` (fora do app, versionado como referência): `tokens.json`,
specs por tela, `inconsistencias.json` (resoluções de divergência de pixel),
ícones SVG e PNGs de referência de cada estado.

## Configuração de IA / SDD neste repo

- `specs/` — constituição, especificação, plano e tarefas (o SDD caseiro).
- `.claude/commands/` — comandos do fluxo (ex.: gerar/atualizar spec, revisar
  pixel-perfect). Descritos aqui para que outro agente os replique.
- **Por que não usamos o GitHub Spec Kit:** decisão consciente — para um app
  deste tamanho, o CLI/boilerplate do framework seria desproporcional; mantivemos
  a mesma disciplina (constitution→spec→plan→tasks) de forma enxuta. Ver
  `specs/plan.md` §9.

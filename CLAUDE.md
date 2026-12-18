# CLAUDE.md

A fonte de verdade das convenções deste repositório é **agnóstica de ferramenta**
e vive em `AGENTS.md`. Leia-o integralmente antes de qualquer edição:

@AGENTS.md

## Específico do Claude Code

- Comandos do fluxo SDD ficam em `.claude/commands/` (ver `AGENTS.md`).
- Antes de implementar uma tela, releia a spec correspondente em `specs/` e o
  spec de design em `_design-export/.../<tela>.json` + o PNG do estado.
- Ao mexer em layout, confira o `_design-export/.../inconsistencias.json` antes
  de "corrigir" um desalinhamento — muitos já têm resolução definida.

# Constituição do Projeto — FIAP School App

> Documento-raiz do Spec-Driven Development (SDD). Define os princípios
> **inegociáveis** que governam todas as decisões de spec, plano e código.
> Em caso de conflito entre documentos, **esta constituição prevalece**.

## 1. Propósito

Aplicativo mobile (React Native) em que o **responsável** acompanha, do(s)
aluno(s) vinculado(s): as **aulas do dia** e o **boletim anual** (notas e
faltas). Fonte de dados: um **JSON** de responsáveis. O app deve reproduzir o
layout do Figma com fidelidade **pixel-perfect**.

## 2. Princípios inegociáveis

1. **Idioma.** Todo o código, identificadores, comentários e mensagens de
   commit/PR em **inglês**. Apenas o texto exibido ao usuário é em
   **português (pt-BR)**, centralizado em um único módulo de strings.
2. **Pixel-perfect.** Fontes, espaçamentos, cores e tamanhos seguem o Figma ao
   detalhe. Nada de "número mágico": todo valor vem de um **token** de tema.
3. **Animação em todas as telas**, com performance. Preferir `transform`/
   `opacity` na UI thread (Reanimated). Movimento intencional, nunca gratuito.
4. **Qualidade de código é entregável.** Avaliado não só "roda", mas
   organização, componentização, nomes, tipagem e testes.
5. **Nomes explicativos.** Proibidas variáveis de 1–3 letras (exceto índices
   triviais de laço). O nome revela a intenção.
6. **TypeScript `strict`, sem `any`.** Tipos modelam o domínio real.
7. **SOLID pragmático + Clean Architecture leve.** Camadas e regra de
   dependência sim; cerimônia desnecessária não (ver `plan.md`).
8. **Estados de UI explícitos** (loading / erro / vazio) onde o fluxo os
   produz — sem estados mortos.
9. **Acessibilidade mínima** em todo elemento interativo (label, role, estado,
   alvo de toque ≥ 44dp).

## 3. Restrições tecnológicas (obrigatórias)

- **React Native CLI** (não Expo)
- **TypeScript**
- **Restyle** (Shopify) para tema e componentes
- Gerenciador de pacotes: **yarn**

Demais dependências: apenas as necessárias, justificadas em `plan.md`.

## 4. Política de dados

- O **JSON é a fonte de verdade**, acessado **sempre** por trás de uma
  **interface de repositório** — a UI nunca lê o JSON diretamente.
- Autenticação por **CPF + senha**. O CPF no JSON vem **sem máscara**: a máscara
  é só de UI e é removida antes de qualquer comparação.
- Firebase/API não são implementados; a arquitetura fica **pronta** para eles e
  isso é **documentado** (decisão em `plan.md`).

## 5. Padrões de código

- **Conventional Commits**, uma linha imperativa e explicativa.
  **Sem assinatura de autoria de IA** em commits ou PRs.
- Convenção de nomes: `PascalCase` (componentes/tipos), `camelCase` (resto),
  arquivos consistentes com o que exportam.
- **Path aliases** (`@/...`) — sem imports relativos frágeis.
- ESLint + Prettier + TypeScript estrito aplicados em pre-commit.

## 6. Fluxo de versionamento

- **Feature branches + Pull Requests**; `main` sempre estável.
- Commits atômicos (uma preocupação por commit).

## 7. Definition of Done (por tarefa)

- [ ] Atende ao requisito e ao layout (pixel-perfect conferido no print).
- [ ] Tipado, sem `any`, sem warning de lint.
- [ ] Animação/feedback presentes quando a tela os exige.
- [ ] Estados loading/erro/vazio tratados quando aplicável.
- [ ] Acessibilidade mínima aplicada.
- [ ] Testes das regras/utilitários relevantes passando.
- [ ] Strings de usuário em pt-BR no módulo de strings.

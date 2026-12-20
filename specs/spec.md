# Especificação Funcional — FIAP School App

> O **quê** e o **porquê**. Critérios de aceite por tela, modelo de domínio,
> regras de negócio e rastreabilidade dos requisitos do enunciado.

## 1. Atores e visão geral

- **Responsável:** autentica por CPF + senha; vê aulas e boletim do aluno
  selecionado; troca de aluno quando há mais de um.
- **Aluno:** entidade visualizada (não autentica).

Dados de teste contêm **2 responsáveis**: Gustavo (**2 alunos** → exige seleção)
e Adelaide (**1 aluno** → sem seleção).

## 2. Modelo de domínio (derivado do JSON)

```
Guardian   { id; cpf; email; firstName; lastName; students[] }
Student    { rm; className; period; firstName; lastName; schedule[]; reportCards[] }
ScheduleDay{ date: ISO; classes: ClassSession[] }
ClassSession { start; end; subject }        // "horario" "07:15 - 08:00" → split
ReportCard { year; className; terms[] }
Term       { number: 1|2|3; subjects: SubjectGrade[] }
SubjectGrade { name; grade: number|null; absences: number|null }
```

## 3. Telas e critérios de aceite

### 3.1 Login (não autenticada)

- Logo FIAP, campos **CPF** e **SENHA** (ambos centralizados, input de linha).
- CPF com **máscara `XXX.XXX.XXX-XX`**; comparação feita com dígitos crus.
- Botão **FAZER LOGIN** colado ao rodapé, largura total: **desabilitado** até os
  dois campos preenchidos; ativo com texto preto.
- **Erro** de credencial: mensagem na **cor primária** (não vermelho) —
  "Usuário ou senha inválida. Pode tentar novamente?".
- **Loading:** botão sem texto + `ActivityIndicator` preto (não desenhado no
  Figma — ver `inconsistencias.json`).
- **Sem** recuperação de senha nem cadastro.
- **Sessão persistente:** reabrir o app autenticado abre direto em Aulas.

### 3.2 Cabeçalho (todas as telas autenticadas)

- Barra de ações: logo; **TROCAR PERFIL** (só se > 1 aluno); **SAIR** (logout).
- "Olá, **NOME DO RESPONSÁVEL**" (primeiro nome, uppercase).
- Nome do aluno (uppercase) + linha `{turma} - RM {rm} - {período}`.

### 3.3 Rodapé (tab bar)

- Navegação **AGENDA ↔ BOLETIM**. Aba ativa na cor primária.
- A tela de seleção de aluno **não** faz parte do rodapé.

### 3.4 Aulas / AGENDA

- **Dropdown** de dia (semana 16–22/03/2025); abre por padrão em
  **17/03, segunda-feira** (primeiro dia útil, conforme Figma).
- Lista: **horário** (início–fim) + **disciplina**, com marcador.
- **Dia sem aula** → estado vazio: imagem + "Sem aulas neste dia".

### 3.5 Boletim / BOLETIM

- **Dropdown de ano/turma** (`7EF - 2025`, e `6EF - 2024` quando existir).
- **Acordeão de trimestre** → **acordeão de disciplina** → `Nota:` e `Faltas:`.
- Trimestre/disciplina **não avaliados** (`null`) exibem `-`.
- Disciplinas renderizadas **dinamicamente** a partir do dado (a lista varia
  entre alunos/trimestres — ver §4).
- **Bônus:** navegação entre anos anteriores quando houver dado (ex.: Rafael
  tem 2024 completo).

### 3.6 Seleção de aluno (secundária)

- Só quando o responsável tem **> 1 aluno**.
- Cabeçalho **FECHAR ✕**; título "Escolha o perfil que você quer visualizar".
- Cards com nome completo, `{turma} - RM {rm} - {período}`; selecionado com
  **borda primária**.
- Ao escolher, **volta para a tela em que o responsável estava**.

## 4. Regras de negócio e armadilhas (do dado real)

1. **CPF sem máscara** no JSON → normalizar antes de comparar.
2. **Lista de disciplinas não é fixa:** o boletim 2025/T1 da Bianca tem 11
   disciplinas (sem "Arte"), que reaparece nos trimestres nulos dela. **Nunca**
   hardcodar a lista.
3. **Trimestres 2 e 3 de 2025** vêm com `nota`/`faltas` = `null` → render "-".
4. **Semana fixa** 16–22/03; **sábado e domingo** têm `aulas: []` → estado vazio.
5. **1 aluno** → pular seleção e ocultar "TROCAR PERFIL".
6. **Seletor de ano condicional**: só mostra anos existentes no dado.

## 5. Estados de erro / vazio

- Login inválido (mensagem primária).
- **Carregamento de agenda/boletim:** spinner enquanto busca; em caso de falha,
  mensagem + **TENTAR NOVAMENTE**. Caminho pronto para a fonte HTTP (nível 2);
  inerte com o JSON local, que não falha.
- Dia sem aulas (estado vazio ilustrado).
- Responsável sem alunos (cenário defensivo sugerido pelo enunciado).
- Ano/trimestre sem notas (valores "-").

## 6. Rastreabilidade (enunciado → onde é atendido)

| Requisito do enunciado                                   | Atendido em                           |
| -------------------------------------------------------- | ------------------------------------- |
| Login CPF+senha, máscara, erro                           | §3.1                                  |
| Sem recuperação/cadastro                                 | §3.1                                  |
| Sessão persistente                                       | §3.1 + redux-persist/MMKV (`plan.md`) |
| Cabeçalho (responsável + aluno + trocar + sair)          | §3.2                                  |
| Rodapé Aulas/Boletim                                     | §3.3                                  |
| Aulas do dia + horários + navegação de dias              | §3.4                                  |
| Boletim 2025, só T1 avaliado, ano/turma/trimestres       | §3.5                                  |
| Bônus anos anteriores                                    | §3.5                                  |
| Seleção de aluno (fora do rodapé, volta à tela anterior) | §3.6                                  |
| Animações em todas as telas                              | `plan.md` §Animações                  |
| iOS + Android                                            | `plan.md` §Plataformas                |
| SDD + arquivos de IA no repo                             | `AGENTS.md`, `.claude/`, `specs/`     |

# Exemplo: quadro da agenda online

> **Caso fictício.** O projeto, as tarefas, as datas e os PRs foram inventados para mostrar a forma. Continua o exemplo do plano técnico do Tech Lead.

## docs/quadro.md

Limite de fazendo: 2
Atualizado em: 2026-01-16

| # | Tarefa | Status | Dono | Início | Bloqueio | Prova |
|---|---|---|---|---|---|---|
| 1 | Atendente cadastra os horários livres de um médico | feito | Backend | 2026-01-12 | - | PR #4, QA ok |
| 2 | Paciente logado vê os horários livres de um dia | revisão | Full stack | 2026-01-12 | - | PR #6 |
| 3 | Paciente marca um horário e vê a confirmação | fazendo | Backend | 2026-01-13 | Falta o prazo de cancelamento (gerente) | |
| 5 | Telas revisadas para celular e leitor de tela | fazendo | UX | 2026-01-15 | - | |
| 4 | Paciente cancela dentro do prazo combinado | a fazer | Full stack | | - | |

## Passo 5, conferência
```
$ python3 scripts/conferir-quadro.py docs/quadro.md --limite fazendo=2 --hoje 2026-01-16
contagem	a fazer	1
contagem	fazendo	2
contagem	revisao	1
contagem	feito	1
parado	2	Paciente logado vê os horários livres de um dia	4 dias desde o início, agora em revisao
bloqueado	3	Paciente marca um horário e vê a confirmação	Falta o prazo de cancelamento (gerente)
parado	3	Paciente marca um horário e vê a confirmação	3 dias desde o início, agora em fazendo
```

## Passo 6, mensagem no canal
**Quadro, 2026-01-16**
Mudou: #1 revisão → feito (QA ok no PR #4); #5 a fazer → fazendo (UX começou hoje).
Precisa de alguém: #3 bloqueado, falta o prazo de cancelamento; quem destrava: gerente da clínica. #2 em revisão há 4 dias; QA, consegue olhar o PR #6 hoje?
Atenção: fazendo está no limite (2 de 2); próximo passo é terminar, não começar.
Não conferi: não abri os PRs, só o status deles.

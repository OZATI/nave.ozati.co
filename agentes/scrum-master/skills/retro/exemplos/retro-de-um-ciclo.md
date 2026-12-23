# Exemplo: retro de um ciclo

> **Caso fictício.** O projeto, o time, as datas e os fatos foram inventados para mostrar a forma. Continua o exemplo da agenda online.

# Retro do ciclo 1, 2026-01-23

- **Formato:** Manter, Mudar, Perguntar, por escrito
- **Participantes:** gerente da clínica, Tech Lead, Backend, Full stack, UX, QA
- **Duração:** um dia para responder e uma conversa curta para escolher

## Da retro anterior
Primeira retro do projeto; nada a conferir.

## Fatos
- Entregue: #1, #2, #3, #5.
- Não terminou: #4 (cancelar), começou no último dia.
- Parados: #2 ficou 6 dias desde o início; 4 deles esperando revisão (resumos de 14/01 a 19/01).
- Bloqueios: #3 bloqueado 3 dias sem o prazo de cancelamento (resumos de 14/01 a 16/01).
- Revisão: PR #6 esperou 4 dias pelo QA.
- Incidentes: nenhum.
Fontes: `docs/quadro.md`, `docs/resumos/`, PRs #4, #6, #9.

## O que apareceu
| Grupo | Fatos ligados | Causa que controlamos |
|---|---|---|
| Revisão demorada | PR #6, 4 dias esperando | O QA não sabia que havia PR novo; ninguém avisava |
| Dúvida de negócio no meio da tarefa | #3 bloqueado 3 dias | A pergunta do prazo só apareceu depois de começar |
| Telas boas de primeira | #5 sem retrabalho | UX revisou antes do teste como usuário |

## Manter
- UX revisar as telas antes do teste como usuário.

## Mudanças
| # | Mudança | Dono | Funcionou se | Conferir em | Cartão |
|---|---|---|---|---|---|
| 1 | Marcar o QA no canal quando um cartão entrar em revisão | Scrum Master | Nenhum PR passa de 1 dia em revisão | Próxima retro | #7 |
| 2 | No plano técnico, listar as perguntas de negócio e só puxar a tarefa com a resposta | Tech Lead | Nenhum bloqueio por falta de resposta de negócio | Próxima retro | #8 |

## Não conferi
- O QA respondeu depois do prazo; as respostas dele entraram, mas não houve tempo de perguntar mais.

## Mensagem enviada no canal
**Retro do ciclo 1**
Manter: UX revisando as telas antes do teste.
Mudar: marcar o QA quando um cartão entra em revisão (Scrum Master, conferir na próxima retro); perguntas de negócio respondidas antes de puxar a tarefa (Tech Lead, conferir na próxima retro).
Da retro anterior: primeira retro.
Não conferi: respostas do QA chegaram depois do prazo.

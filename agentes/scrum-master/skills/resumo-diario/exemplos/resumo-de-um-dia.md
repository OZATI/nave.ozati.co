# Exemplo: resumo de um dia

> **Caso fictício.** O projeto, as tarefas, as datas e os PRs foram inventados para mostrar a forma. Continua o exemplo do quadro da agenda online.

## O que a skill leu
- Quadro em `docs/quadro.md` às 09:00: #1 foi para feito ontem; #3 bloqueado; #2 em revisão há 4 dias; #5 começou.
- `gh pr list --state open`: PR #6 (cartão #2) aberto, sem revisão.
- `gh run list --status failure`: nada desde ontem.
- Canal do time: a gerente avisou que responde o prazo de cancelamento até o fim do dia.

## Resumo enviado

**Resumo de sexta-feira, 2026-01-16**
1. Feito: atendente já cadastra os horários livres de cada médico (#1, PR #4).
2. Em curso: paciente vê os horários livres (#2, em revisão no PR #6); revisão das telas para celular (#5, UX).
3. Bloqueado: marcar horário (#3) sem o prazo de cancelamento, desde 14/01.
4. Quem destrava: gerente da clínica: dizer o prazo (avisou que responde hoje); QA: revisar o PR #6, parado há 4 dias.
5. Foco de hoje: fechar a revisão do #2 antes de puxar o #4.
_Fonte: quadro às 09:00. Não conferi: se o PR #6 tem conflito com a main._

## Arquivo guardado
`docs/resumos/2026-01-16.md` com o texto acima.

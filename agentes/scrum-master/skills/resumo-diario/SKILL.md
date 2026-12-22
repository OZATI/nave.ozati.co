---
name: resumo-diario
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Escreve todo dia um resumo de 5 linhas do time (o que ficou feito, o que está em curso, o que travou e quem destrava), tirado do quadro e dos PRs, sem inventar nada. Use quando for o horário combinado do resumo, quando alguém perguntar "como estamos hoje?" ou quando o time não fizer a reunião diária e precisar do resumo por escrito.
---

# Resumo diário

Cinco linhas por dia que qualquer pessoa da empresa entende: o que andou, o que está andando, o que travou e quem pode destravar. A palavra que guia esta skill é **destravar**: o resumo existe para que um bloqueio chegue a quem resolve no mesmo dia.

## Quando usar
- No horário combinado no onboarding, uma vez por dia útil.
- Quando alguém pede o andamento do dia.
- Quando o time trabalha em horários diferentes e não faz a reunião diária ao vivo.

O resumo não substitui a reunião diária do Scrum (Daily Scrum), que é do time e serve para ajustar o plano do dia; ele registra o estado para quem não estava. Não é esta skill: mover cartões (use `quadro`) nem olhar o ciclo inteiro (use `retro`).

## Regras
- Escreva no máximo 5 linhas, na ordem: feito, em curso, bloqueado, quem destrava, foco de hoje.
- Cada item cita o número do cartão ou o link do PR. Sem fonte, não entra.
- Escreva para quem não é técnico: o resultado ("paciente já vê os horários"), não a tarefa interna ("endpoint GET").
- Todo bloqueio tem um nome de quem destrava e o que essa pessoa precisa fazer.
- Mostre só o que aconteceu. Previsão de prazo fica fora; "falta" é melhor que "fica pronto amanhã".
- Fale do trabalho, não do desempenho das pessoas.
- Use o canal registrado no onboarding. Sem permissão para enviar, entregue o rascunho.
- Dia sem mudança também tem resumo: "sem mudança desde ontem" é uma informação.

## Passo a passo
1. **Ler o estado de hoje.** Leia o quadro (com a skill `quadro`, ou `python3 ../quadro/scripts/conferir-quadro.py docs/quadro.md` se for Markdown) e o resumo anterior.
   **Pronto quando:** você tem a lista de cartões que mudaram de coluna desde o último resumo, os bloqueados e os parados.
2. **Juntar os sinais de fora do quadro.** PRs abertos e juntados, esteira (CI) que falhou e pedidos no canal do time desde o último resumo, pelos caminhos de [de-onde-vem.md](referencias/de-onde-vem.md).
   **Pronto quando:** cada sinal achado está ligado a um cartão, ou anotado como "sem cartão" para avisar no quadro.
3. **Escrever as 5 linhas.** Use o modelo de [modelo-e-regras.md](referencias/modelo-e-regras.md).
   **Pronto quando:** existem no máximo 5 linhas, cada item com número do cartão ou link, e a linha "quem destrava" tem um nome para cada bloqueio.
4. **Conferir antes de mandar.** Releia contra o quadro: nenhum número ou data sem fonte, nenhum prazo prometido, nenhum dado sensível (senha, dado de cliente).
   **Pronto quando:** três itens ao acaso foram conferidos contra o quadro ou o PR e batem.
5. **Enviar e guardar.** Envie no canal do time, marcando quem destrava. Guarde o texto em `docs/resumos/AAAA-MM-DD.md` (ou no lugar de `docs/nave/config.md`) para a retro usar.
   **Pronto quando:** a mensagem foi enviada (ou o rascunho entregue) e o arquivo do dia existe.

## Entrega
```markdown
**Resumo de <dia da semana>, <AAAA-MM-DD>**
1. Feito: <resultado (#cartão, PR)>
2. Em curso: <resultado (#cartão, dono)>
3. Bloqueado: <o quê (#cartão), desde quando>
4. Quem destrava: <nome ou papel: o que precisa fazer>
5. Foco de hoje: <1 ou 2 itens, ligados à meta do ciclo>
_Fonte: quadro às <hora>. Não conferi: <ex.: o CI do PR #9 ainda rodava>._
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/modelo-e-regras.md](referencias/modelo-e-regras.md) | No passo 3, para escrever cada linha e evitar os erros comuns |
| [referencias/de-onde-vem.md](referencias/de-onde-vem.md) | No passo 2, para saber onde ler PRs, CI e canal |
| [exemplos/resumo-de-um-dia.md](exemplos/resumo-de-um-dia.md) | Para ver um resumo pronto (caso fictício) |

## Fora do escopo
- Relatório semanal ou para cliente (é mais longo; o Scrum Master sobe de nível para isso).
- Avaliar o trabalho de cada pessoa.
- Decidir prioridade ou mudar a ordem do quadro.
- Conduzir a reunião diária do time.

## Fontes
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html) (CC BY-SA 4.0), seção Daily Scrum: evento de 15 minutos para olhar o avanço rumo à meta da Sprint e ajustar o plano do dia. Versão em português: [PDF oficial](https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf).
- [The Kanban Guide](https://kanbanguides.org/the-kanban-guide/): idade do item e atenção ao que está parado.
- [GitHub CLI, gh pr list](https://cli.github.com/manual/gh_pr_list) e [gh run list](https://cli.github.com/manual/gh_run_list).
- Mike Cohn, *Agile Estimating and Planning*, 2005 ([Open Library](https://openlibrary.org/books/OL3407465M)).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 5 passos com critério de pronto, modelo de 5 linhas, fontes de cada linha e exemplo fictício |

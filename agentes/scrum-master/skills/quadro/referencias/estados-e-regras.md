# Estados e regras do quadro

## As quatro colunas
| Coluna | Quer dizer | Entra quando (prova) | Sai quando (prova) |
|---|---|---|---|
| **a fazer** | Tarefa aceita, na ordem do Product Manager | Veio do plano técnico com dono e critério de aceite | O dono começou: branch criada ou mensagem dele |
| **fazendo** | Alguém está trabalhando agora | Dono confirmou que começou; anotar a data de início | PR aberto |
| **revisão** | PR aberto, esperando QA ou revisão de risco | Link do PR | QA aprovou ou o PR foi juntado por uma pessoa |
| **feito** | Critério de aceite atendido e aprovado | Aprovação do QA ou merge feito por pessoa | Não sai; se voltar a quebrar, abre cartão novo |

Revisão pediu mudança: o cartão volta para **fazendo**, com o link do comentário.

## Bloqueio
- É uma marca no cartão (rótulo, campo ou coluna "Bloqueio" no Markdown), não uma coluna.
- Sempre com o motivo e **quem destrava** (uma pessoa ou um astronauta).
- Bloqueio de mais de um dia vai no resumo diário, na linha "bloqueado".

## Limite de trabalho em andamento
O [Kanban Guide](https://kanbanguides.org/the-kanban-guide/) pede que o time controle quantos itens estão em andamento ao mesmo tempo, sem fixar um número. Na NAVE:
- O time combina o limite de "fazendo". Sem número combinado, proponha começar com uma tarefa por pessoa ou astronauta ativo, e ajustar na retro.
- Coluna acima do limite: avise e sugira terminar ou destravar algo antes de puxar tarefa nova.
- Exceção (urgência de produção) fica escrita no cartão.

## Idade do item
Idade é o tempo desde o início até hoje, para o que ainda não terminou (no Kanban Guide, *Work Item Age*). Cartão com idade maior que o combinado (padrão do script: 2 dias, igual a quatro tarefas de meio dia) é "parado": pergunte ao dono se precisa de ajuda ou se a tarefa deve ser dividida pelo Tech Lead.

## Modelo de quadro em Markdown
Para quando não há ferramenta. Arquivo `docs/quadro.md`:

```markdown
# Quadro do <projeto>

Limite de fazendo: <N, ou "sem limite, a combinar">
Atualizado em: <AAAA-MM-DD>

| # | Tarefa | Status | Dono | Início | Bloqueio | Prova |
|---|---|---|---|---|---|---|
| 1 | <resultado em uma frase> | a fazer | <astronauta ou pessoa> | | - | |
| 2 | <...> | fazendo | <...> | AAAA-MM-DD | - | |
| 3 | <...> | revisão | <...> | AAAA-MM-DD | - | <link do PR> |
| 4 | <...> | feito | <...> | AAAA-MM-DD | - | <link do PR e do ok> |
```

Regras do arquivo:
- Uma linha por tarefa; a ordem das linhas "a fazer" é a do Product Manager.
- Status escrito exatamente como as quatro colunas.
- Datas em AAAA-MM-DD para o script ler.
- A tabela é a primeira do arquivo com as colunas Tarefa e Status.
- Feito há mais de um ciclo pode ir para `docs/quadro-arquivo.md`, para o quadro não crescer.

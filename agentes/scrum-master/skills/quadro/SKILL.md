---
name: quadro
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Cria e mantém o quadro de tarefas do time (a fazer, fazendo, revisão, feito), mudando cada cartão de lugar só com prova e apontando o que está parado, bloqueado ou sem dono. Use quando começar um projeto, quando chegar um plano novo do Tech Lead, quando uma tarefa mudar de status ou quando alguém perguntar "como está o andamento?".
---

# Quadro

O quadro é a lista visível de tudo o que o time está fazendo, dividida em colunas, para qualquer pessoa ver em segundos o que anda e o que travou. A palavra que guia esta skill é **fluxo**: menos tarefas abertas ao mesmo tempo, cada uma andando até o fim.

## Quando usar
- Projeto novo, sem quadro ainda.
- Chegou um plano técnico com tarefas novas.
- Uma tarefa mudou de status (PR aberto, revisão aprovada, bloqueio).
- Alguém pediu o andamento ou o quadro parece desatualizado.

Não é esta skill: o resumo do dia para o time (use `resumo-diario`), a conversa de fim de ciclo (use `retro`), quebrar o pedido em tarefas (é do Tech Lead, skill `plano-tecnico`) ou decidir o que vem primeiro (é do Product Manager).

## Regras
- Use quatro colunas: **a fazer**, **fazendo**, **revisão**, **feito**. Bloqueio é uma marca no cartão, não uma coluna.
- Mova um cartão só com prova: link do PR, comentário do QA, mensagem do dono. Guarde o link no cartão.
- Mantenha a ordem de "a fazer" que o Product Manager definiu. Dúvida de prioridade vai para ele.
- Respeite o limite de "fazendo" combinado com o time; acima dele, o próximo passo é terminar algo, não começar outro.
- Cada cartão em andamento tem dono e data de início.
- Use a ferramenta registrada no onboarding (GitHub Projects, Jira, Trello ou Linear). Sem ferramenta, um arquivo `docs/quadro.md` no repositório.
- Mude o quadro na ferramenta só se a pessoa deu essa permissão no onboarding; sem ela, entregue a lista de mudanças para a pessoa aplicar.
- Prazo não se inventa: o quadro mostra o que está feito e o que falta.

## Passo a passo
1. **Achar o quadro.** Procure em `docs/nave/config.md` ou na memória do onboarding qual ferramenta e qual quadro. Teste a leitura (veja [ferramentas.md](referencias/ferramentas.md)).
   **Pronto quando:** a ferramenta e o endereço do quadro estão anotados e uma leitura voltou com os cartões; ou o arquivo `docs/quadro.md` foi criado a partir do modelo.
2. **Arrumar colunas e limites.** Confira se o quadro tem as quatro colunas e o limite de "fazendo". Sem limite combinado, proponha um ao time seguindo [estados-e-regras.md](referencias/estados-e-regras.md).
   **Pronto quando:** as quatro colunas existem e o limite de "fazendo" está escrito no quadro, ou está anotado como "sem limite, a combinar".
3. **Receber tarefas novas.** Para cada tarefa do plano técnico, crie um cartão em "a fazer" com título, critério de aceite, dono, nível de modelo e de quem depende.
   **Pronto quando:** toda tarefa do plano tem cartão, nenhum cartão novo está sem dono e a ordem segue a do Product Manager.
4. **Mover com prova.** Para cada mudança de status, confira a prova e mova o cartão segundo a tabela de [estados-e-regras.md](referencias/estados-e-regras.md).
   **Pronto quando:** cada cartão movido tem o link da prova e a data; cartão sem prova ficou onde estava, com uma pergunta ao dono.
5. **Conferir a saúde.** Procure cartões parados, bloqueados, sem dono e colunas acima do limite. No `docs/quadro.md`, rode `python3 scripts/conferir-quadro.py docs/quadro.md --limite fazendo=<N>`; na ferramenta, use os filtros dela.
   **Pronto quando:** há uma lista com cada problema achado (ou "nada a apontar") e, para cada bloqueio, quem destrava.
6. **Avisar.** Mande no canal do time uma mensagem curta: o que mudou de coluna e o que precisa de alguém, marcando quem.
   **Pronto quando:** a mensagem foi enviada, ou ficou como rascunho para a pessoa aprovar se o envio não foi autorizado.

## Entrega
- O quadro atualizado na ferramenta ou em `docs/quadro.md`.
- Uma mensagem curta, neste formato:

```markdown
**Quadro, <data>**
Mudou: <#3 fazendo → revisão (PR #12)>, <#1 revisão → feito (QA ok)>
Precisa de alguém: <#5 bloqueado: falta acesso ao serviço de e-mail; quem destrava: DevOps>
Atenção: <fazendo com 4 de limite 3>
Não conferi: <ex.: não abri os PRs, só o status deles>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/estados-e-regras.md](referencias/estados-e-regras.md) | Nos passos 2 e 4: o que cada coluna quer dizer, quando um cartão anda, limite e modelo do quadro em Markdown |
| [referencias/ferramentas.md](referencias/ferramentas.md) | No passo 1: como ler e mudar o quadro em cada ferramenta |
| [scripts/conferir-quadro.py](scripts/conferir-quadro.py) | No passo 5, quando o quadro é um arquivo Markdown |
| [exemplos/quadro-agenda.md](exemplos/quadro-agenda.md) | Para ver um quadro e uma conferência prontos (caso fictício) |

## Fora do escopo
- Decidir prioridade ou escrever as tarefas técnicas.
- Estimar prazo, velocidade ou data de entrega para cliente.
- Configurar automações da ferramenta (é do CI/CD, se o time quiser).
- Cobrar pessoas por desempenho; o quadro mostra o trabalho, não avalia quem faz.

## Fontes
- [The Kanban Guide](https://kanbanguides.org/the-kanban-guide/) (edição de maio de 2025): visualizar o fluxo, controlar o trabalho em andamento e medir a idade de cada item.
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html) (CC BY-SA 4.0): Sprint Backlog visível e atualizado pelo time.
- [GitHub CLI, gh project](https://cli.github.com/manual/gh_project) e [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects).
- [Jira Cloud, suporte](https://support.atlassian.com/jira-software-cloud/) e [Trello, guia](https://trello.com/guide).
- Jeff Sutherland, *Scrum: The Art of Doing Twice the Work in Half the Time*, 2015 ([Open Library](https://openlibrary.org/books/OL28563470M)).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 6 passos com critério de pronto, quatro colunas, mudança só com prova, limite de "fazendo", script que confere o quadro em Markdown e exemplo fictício |

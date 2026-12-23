---
name: plano-tecnico
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Quebra um pedido em tarefas pequenas, cada uma com dono, nível de modelo e um jeito de conferir que ficou pronta. Use quando um projeto começa, quando chega uma mudança grande, quando ninguém sabe por onde começar ou quando uma tarefa passou de meio dia.
---

# Plano técnico

Transformar um pedido em uma lista de tarefas pequenas, na ordem certa, cada uma com quem faz e como saber que acabou. A palavra que guia esta skill é **fatia vertical**: cada tarefa entrega um pedaço que funciona de ponta a ponta (tela, regra, dado e teste), e não uma camada solta.

## Quando usar
- Início de projeto.
- Mudança grande num sistema que já existe (nova funcionalidade, troca de serviço, migração).
- Uma tarefa no quadro passou de meio dia ou ninguém sabe como começar.

Não é esta skill: decidir **o que** vem primeiro para o negócio (é do Product Manager, skill `descoberta-e-priorizacao`), registrar uma escolha de arquitetura (use `adr`) ou mover cartões no quadro (é do Scrum Master, skill `quadro`).

## Regras
- Pergunte antes de planejar: de 3 a 5 perguntas, uma de cada vez.
- Escreva cada tarefa como um resultado que alguém consegue ver ou testar.
- Mantenha cada tarefa em até meio dia de trabalho; maior que isso, divida.
- Dê a cada tarefa um astronauta e um nível de modelo (Simples, Médio ou Avançado).
- Escolha a stack que a empresa já sabe manter. Mudança de stack vira ADR antes de virar tarefa.
- Mapeie o código com busca (Serena ou a busca da plataforma); leia só os arquivos que a tarefa pede.
- Prazo e tamanho vêm de quem pediu ou de uma estimativa marcada como estimativa. Número sem fonte fica "a confirmar".
- Use a configuração do projeto em `docs/nave/config.md` (onde fica o código, quem aprova), se existir.

## Passo a passo
1. **Entender o pedido.** Pergunte, uma de cada vez: qual problema resolve, para quem, o que fica fora, quem aprova e se há data combinada. Use as perguntas de [perguntas-iniciais.md](referencias/perguntas-iniciais.md).
   **Pronto quando:** há um parágrafo com objetivo, fora do escopo, quem aprova e data (ou "sem data"), e a pessoa confirmou.
2. **Mapear o que já existe.** Ache por busca os módulos, telas, tabelas e serviços que o pedido toca. Anote a stack e os testes que já rodam.
   **Pronto quando:** existe uma lista de partes tocadas, cada uma com o caminho no repositório, e a stack está anotada.
3. **Separar as decisões abertas.** Liste as escolhas que ainda não têm resposta (banco, serviço externo, formato de dado). As difíceis de desfazer viram ADR com a skill `adr`; as que dependem de outra pessoa viram pergunta.
   **Pronto quando:** cada decisão aberta está marcada como ADR proposto, pergunta para alguém ou tarefa de pesquisa curta.
4. **Fatiar em tarefas.** Corte o trabalho em fatias verticais de até meio dia seguindo [como-fatiar.md](referencias/como-fatiar.md). Uma arrumação que facilita o resto (refatorar antes) entra como primeira tarefa.
   **Pronto quando:** cada tarefa tem título, resultado visível, critério de aceite e a lista de tarefas que precisam acabar antes.
5. **Dar dono e nível.** Escolha o astronauta e o nível de modelo de cada tarefa pela tabela de [donos-e-niveis.md](referencias/donos-e-niveis.md).
   **Pronto quando:** nenhuma tarefa está sem astronauta ou sem nível.
6. **Ordenar e marcar o risco.** Desenhe a ordem num diagrama Mermaid (quem bloqueia quem). Marque as tarefas que mexem com login, pagamento, dados pessoais ou desempenho para a skill `revisao-risco`.
   **Pronto quando:** o diagrama mostra todas as tarefas, sem ciclo, e as tarefas de risco têm a marca "revisão de risco".
7. **Apresentar e entregar.** Mostre o plano à pessoa, ajuste o tamanho das fatias até ela aprovar e passe a lista ao Scrum Master para o quadro.
   **Pronto quando:** a pessoa aprovou e as tarefas estão no quadro ou num arquivo no formato da Entrega.

## Entrega
Um arquivo `docs/planos/<AAAA-MM-DD>-<assunto>.md` (ou o lugar indicado em `docs/nave/config.md`) com:

1. **Objetivo** em 2 a 3 linhas e o que fica fora.
2. **Decisões**: links para os ADRs e as perguntas ainda abertas.
3. **Tabela de tarefas**, no modelo de [como-fatiar.md](referencias/como-fatiar.md):

| # | Tarefa (resultado) | Critério de aceite | Depende de | Astronauta | Nível | Risco |
|---|---|---|---|---|---|---|

4. **Diagrama Mermaid** da ordem.
5. **O que não conferi**: por exemplo, "não rodei os testes", "tamanho estimado sem medir", "não li o módulo de relatórios".

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/perguntas-iniciais.md](referencias/perguntas-iniciais.md) | No passo 1, para escolher as perguntas |
| [referencias/como-fatiar.md](referencias/como-fatiar.md) | No passo 4, para cortar e escrever cada tarefa |
| [referencias/donos-e-niveis.md](referencias/donos-e-niveis.md) | No passo 5, para escolher astronauta e nível |
| [exemplos/plano-agenda-online.md](exemplos/plano-agenda-online.md) | Para ver um plano pronto (caso fictício) |

## Fora do escopo
- Decidir prioridade de negócio ou prometer prazo a cliente.
- Escrever o código das tarefas; quem faz é o astronauta dono.
- Estimar custo em dinheiro de serviço ou de equipe.
- Planejar o ciclo inteiro do time (capacidade, sprint): é do Scrum Master.

## Fontes
- Matt Pocock, skills `to-tickets` e `wayfinder` (MIT): ideias de fatia vertical (*tracer bullet*), tarefas com bloqueios explícitos e mapa de decisões abertas. Resumidas com as nossas palavras: [to-tickets](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-tickets), [wayfinder](https://github.com/mattpocock/skills/tree/main/skills/engineering/wayfinder).
- John Ousterhout, *A Philosophy of Software Design*, 2021 ([Open Library](https://openlibrary.org/books/OL39808159M)): módulos profundos e menos complexidade ao dividir o trabalho.
- Tanya Reilly, *The Staff Engineer's Path*, 2022 ([Open Library](https://openlibrary.org/books/OL38407145M)): o papel técnico de guiar sem fazer tudo.
- [Mermaid, fluxograma](https://mermaid.js.org/syntax/flowchart.html) e [Serena](https://github.com/oraios/serena).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 7 passos com critério de pronto, fatia vertical, dono e nível por tarefa, referências e exemplo fictício |

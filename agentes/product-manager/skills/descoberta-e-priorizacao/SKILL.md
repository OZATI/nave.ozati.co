---
name: descoberta-e-priorizacao
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Leva um pedido solto (de cliente, do dono ou do time) até um item priorizado na fila, com problema, evidência, conta de prioridade e métrica de sucesso. Use quando chegar um pedido novo de funcionalidade, quando a fila estiver sem ordem clara, quando alguém perguntar "por que isso vem antes?" ou na revisão do roadmap.
---

# Descoberta e priorização

Skill do Product Manager. A palavra que guia é **evidência**: nada sobe na fila sem dizer quem sente o problema e como sabemos.

## Quando usar
- Pedido novo de funcionalidade ou mudança.
- Fila com muitos itens e sem ordem explicada.
- Revisão mensal ou trimestral do roadmap.

Não é esta skill: quebrar a especificação em tarefas (use `to-tickets`, do Matt Pocock) nem estimar esforço técnico (é do Tech Lead).

## Regras
- Escreva o problema na linguagem de quem sente, não na da solução.
- Separe **fato** (fala real, dado) de **hipótese** (opinião, palpite). Hipótese vai marcada.
- Toda nota de prioridade mostra a conta e de onde veio cada número.
- Número que ninguém confirmou fica "a confirmar"; nunca chute para fechar a conta.
- A decisão final é do dono do produto. A skill entrega uma proposta.
- Use a configuração do projeto em `docs/nave/config.md` (onde fica a fila, quem aprova), se existir.

## Passo a passo

1. **Reescrever o pedido como problema.** Quem sente, em que situação, o que perde hoje. Use o modelo `modelos/item.md`.
   **Pronto quando:** o item tem as linhas Quem, Situação e Perda preenchidas, sem citar a solução.

2. **Juntar evidência.** Procure falas de cliente (atendimento, vendas, avaliações), dados de uso e pedidos parecidos já na fila. Se faltar, prepare 5 perguntas com `referencias/perguntas-de-entrevista.md` para uma pessoa da empresa fazer.
   **Pronto quando:** há pelo menos uma evidência com fonte e data, ou o roteiro de entrevista está pronto e o item marcado "sem evidência".

3. **Ligar a um resultado.** Diga qual resultado da empresa o item move (o do onboarding) e por qual oportunidade, na árvore resultado → oportunidade → solução.
   **Pronto quando:** o item aponta um resultado e uma oportunidade; se não move nenhum, vai para "talvez depois" com o motivo.

4. **Pensar em mais de uma solução.** Liste 2 ou 3 jeitos de resolver, incluindo o mais barato (às vezes um texto, um processo ou nada). Peça ao Tech Lead o tamanho de cada um.
   **Pronto quando:** há pelo menos 2 soluções com tamanho do Tech Lead ou "tamanho a confirmar".

5. **Calcular a prioridade.** Aplique o método do projeto; sem método definido, use RICE conforme `referencias/metodos-de-prioridade.md`. Mostre a conta.
   **Pronto quando:** a nota está na tabela com alcance, impacto, confiança e esforço, cada um com fonte ou "a confirmar".

6. **Definir a métrica de sucesso.** Uma métrica, o valor de hoje, o que conta como melhora e quando olhar.
   **Pronto quando:** métrica, linha de base (ou "medir antes") e data de revisão estão escritas.

7. **Propor ao dono.** Envie a fila reordenada com o que mudou e por quê. Depois do ok, a especificação vai para `to-spec` e as tarefas para `to-tickets`.
   **Pronto quando:** o dono aprovou, pediu mudança ou recusou, e a resposta está anotada no item.

## Entrega
Um bloco por item, no formato de `modelos/item.md`, e uma tabela da fila:

| Pos. | Item | Resultado | RICE | Confiança | O que falta confirmar |
|---|---|---|---|---|---|

Termine dizendo o que não foi conferido (ex.: "alcance estimado sem dado de uso").

## Arquivos desta skill
| Arquivo | Abra quando |
|---|---|
| `modelos/item.md` | Passo 1, para cada item novo |
| `referencias/perguntas-de-entrevista.md` | Passo 2, quando faltar evidência |
| `referencias/metodos-de-prioridade.md` | Passo 5, para escolher e aplicar o método |

## Fora do escopo
- Estimar esforço técnico ou arquitetura (Tech Lead).
- Quadro e ritmo do time (Scrum Master).
- Pesquisa de mercado ampla (Pesquisa).
- Preço, contrato e promessa de prazo a cliente.

## Fontes
- Marty Cagan, *Inspired*, 2ª ed., Wiley, 2017.
- Teresa Torres, *Continuous Discovery Habits*, 2021 e https://www.producttalk.org/opportunity-solution-trees/
- Rob Fitzpatrick, *The Mom Test*, 2014 e https://www.momtestbook.com/
- RICE, Intercom: https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/
- Skills do Matt Pocock (MIT), na fonte: https://github.com/mattpocock/skills

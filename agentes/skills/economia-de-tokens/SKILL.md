---
name: economia-de-tokens
versao: 0.4.0
licenca: MIT
idioma: pt-BR
description: Revisa a tripulação inteira de agentes e indica, para cada um, o modelo mais barato que dá conta da tarefa, mais as ferramentas abertas e os hábitos que cortam gasto. Use depois de montar a equipe e de novo sempre que criar agentes, o custo subir ou o usuário pedir "revisa para economizar token".
---

# Economia de tokens · skill da NAVE

Token é a unidade que a IA cobra: cada palavra lida ou escrita gasta. Esta skill não é de um fornecedor só. Vale para Claude, ChatGPT, Gemini, Grok, modelos abertos ou uma mistura deles.

## Quando rodar (ciclo)
Ela foi feita para rodar de novo, não uma vez só.
1. **Ao terminar de montar a equipe:** primeira revisão completa.
2. **A cada agente novo ou alterado:** revisão só do que mudou.
3. **Quando o gasto subir** ou o plano bater no limite.
4. **Quando o usuário pedir:** "revisa para economizar token".
5. **Quando sair modelo novo** no plano do usuário: refazer a tabela de níveis.

Cada rodada lê o relatório anterior (`ECONOMIA-RELATORIO.md`) e compara.

## Passo a passo
1. **Inventário.** Rode `python3 ferramentas/revisar-modelos.py agentes/` (neste repositório) ou leia cada `AGENTE.md`. Anote: o que o agente faz, quantas vezes por dia, o tamanho do que ele lê e o modelo atual.
   **Pronto quando:** cada agente da equipe tem uma linha com função, frequência, tamanho do que lê e modelo atual.
2. **Planos do usuário.** Pergunte quais assinaturas ou chaves ele tem. Monte a tabela de níveis com os nomes do plano dele (abaixo). Não invente nome de modelo: confira no plano.
   **Pronto quando:** a tabela de níveis tem os nomes de modelo do plano da pessoa, conferidos no plano.
3. **Classificar cada agente** em um nível (o mesmo nome do campo `modelo.nivel`: simples, medio, avancado):
   | Nível | Serve para | Exemplos |
   |---|---|---|
   | Simples | Tarefa curta, repetida, com regra clara | publicar, resumir, organizar agenda, rodar teste |
   | Médio | Escrever, corrigir, pesquisar com fontes | código, texto, atendimento, pesquisa |
   | Avançado | Decisão difícil, arquitetura, revisão de risco, por pouco tempo | líder técnico, revisão de segurança |
   Regra: começar no nível mais baixo que acerta. Subir só com prova de erro (duas falhas seguidas, por exemplo), e voltar quando a tarefa difícil acabar.
   Antes de baixar, passe pelo **Piso de qualidade** (abaixo) e pelo ranking da categoria em [fontes-de-ranking.md](referencias/fontes-de-ranking.md). Economia que quebra o agente não é economia.
   **Pronto quando:** cada agente tem nível e categoria, e os de saúde, dinheiro, segurança ou decisão difícil estão no nível médio ou acima.
4. **Escalar em vez de exagerar.** Agente leve que falha passa a tarefa para um agente forte, em vez de todos rodarem no modelo caro.
   **Pronto quando:** cada agente leve tem anotado para quem passa a tarefa quando falha.
5. **Cortar o que é lido.** Para cada agente, veja se ele relê coisas demais: arquivos inteiros, conversa longa, saída enorme de ferramenta. Aplique as de [ferramentas-abertas.md](referencias/ferramentas-abertas.md) que servirem.
   **Pronto quando:** cada agente tem pelo menos um hábito ou ferramenta aplicada, ou a nota "nada a cortar".
6. **Medir antes e depois.** Use o painel de uso do próprio plano ou o contador da ferramenta. Sem medida, escreva "não medido". Não prometa porcentagem.
   **Pronto quando:** cada troca tem uma medida antes e depois, ou "não medido".
7. **Relatório.** Escreva `ECONOMIA-RELATORIO.md` com: data, agente, categoria, ranking consultado, nível antigo e novo, resultado do teste, motivo, ferramenta aplicada, medida (ou "não medido") e o que falta conferir.
   **Pronto quando:** `ECONOMIA-RELATORIO.md` existe com uma linha por agente e a seção "o que falta conferir".
8. **Aplicar com ok.** Mudar o modelo de um agente é com o ok do dono da equipe. Atualize o campo `modelo:` do `AGENTE.md` e a seção "Versões".

   **Pronto quando:** o dono da equipe aprovou, o campo `modelo:` e a tabela Versões de cada agente alterado foram atualizados.

## Piso de qualidade (skill saudável)
Esta skill corta gasto sem deixar o agente pior no que ele faz. Cinco regras, nesta ordem:
1. **Categoria primeiro, preço depois.** Cada agente ganha uma categoria principal (tabela abaixo). O modelo escolhido precisa estar bem colocado no ranking *daquela* categoria, não no ranking geral.
2. **Piso por categoria.** Só entra modelo que aparece no ranking da categoria nas fontes de [fontes-de-ranking.md](referencias/fontes-de-ranking.md). Fora do ranking, ou sem dado, não entra. Para agente de saúde, dinheiro, segurança ou decisão difícil, o piso é o nível médio, mesmo que o simples pareça dar conta.
3. **Teste com tarefa real antes de trocar.** Rode 5 a 10 tarefas reais do agente nos dois modelos (antigo e novo) e compare o resultado. Sem teste, a troca fica como proposta no relatório.
4. **Voltar se piorar.** Depois da troca, se aparecer erro que não havia (duas falhas seguidas, retrabalho, reclamação), volte ao modelo anterior e anote o motivo.
5. **Anotar fonte e data.** Toda troca leva no relatório: qual ranking, qual categoria, a data da consulta e o resultado do teste. Não copie posição ou nota de memória: consulte no dia.

| Categoria | O que o agente faz | Onde olhar o ranking |
|---|---|---|
| Raciocínio | Decidir, planejar, revisar risco | Arena (Text, Agent), Artificial Analysis (índice de inteligência), LiveBench |
| Código | Escrever e corrigir software | Arena (WebDev, Code), SWE-bench, Aider, LiveBench (código) |
| Ferramentas | Chamar APIs, rodar comandos, agir sozinho | Arena (Agent), BFCL |
| Texto | Escrever, resumir, atender | Arena (Text), LiveBench (linguagem) |
| Visão | Ler imagem, PDF, print de tela | Arena (Vision, Document) |
| Imagem e vídeo | Gerar ou editar imagem e vídeo | Arena (Text to Image, Image Edit, Video) |
| Busca | Pesquisar na web com fontes | Arena (Search) |

Campo sugerido no `AGENTE.md`: `modelo: {nivel: medio, categoria: codigo, ...}`. Agente sem categoria usa "texto" até ser revisado.

## Escopo de skills que usam esses dados
A economia de tokens é a última de uma família pequena. Cada parte pode virar skill própria quando crescer:

| Skill | Faz | Entrega |
|---|---|---|
| classificar-tarefa | Lê cada AGENTE.md e define a categoria principal | campo `categoria` preenchido |
| consultar-ranking | Abre as fontes acima no dia e anota os modelos bem colocados por categoria, com data | tabela da rodada no relatório |
| piso-de-qualidade | Corta da lista o que fica abaixo do piso da categoria | lista de candidatos por agente |
| economia-de-tokens (esta) | Escolhe o mais barato da lista, aplica ferramentas e hábitos | `ECONOMIA-RELATORIO.md` |
| medir-e-reverter | Compara antes e depois e desfaz troca que piorou | linha "mantido" ou "revertido" no relatório |

Para escolher o modelo de uma **tarefa** (não de um agente) e rodar em lote pela metade do preço, use a skill `modelos-assincronos`.

Hoje as cinco partes rodam juntas dentro desta skill, nos passos acima. Separe só quando uma delas ficar grande.

## Tabela de níveis por fornecedor
A tabela fica em `guias/MODELOS-POR-FORNECEDOR.md`: Claude, ChatGPT, Gemini, Grok, Kimi, DeepSeek, Qwen, GLM, MiniMax e Mistral, com os nomes técnicos do OpenRouter e o preço do dia. A cada rodada:
1. Rode `python3 ferramentas/gerar-modelos.py` (lê a lista pública do OpenRouter, sem chave).
2. Modelo marcado "SUMIU" saiu do OpenRouter: troque pelo sucessor em `guias/modelos-por-nivel.json`.
3. Copie a linha do nível para a seção "Meu modelo" de cada AGENTE.md que mudou.

Misturar fornecedores é permitido: um roteador (abaixo) manda cada tarefa ao modelo mais barato que dá conta.

## Hábitos que entram em todo AGENTE.md
- Ler só o que a tarefa pede; buscar em vez de abrir tudo.
- Respostas curtas: o que mudou, a prova, o que falta.
- Conversa nova a cada tarefa grande; conversa longa relê tudo a cada mensagem.
- Passar para o agente certo em vez de insistir.

## Entrega
- `ECONOMIA-RELATORIO.md` com uma linha por agente (ver [exemplo-relatorio.md](exemplo-relatorio.md)).
- Na conversa: quantos agentes mudam de nível, quais ficam como proposta por falta de teste e o que não foi medido.

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/fontes-de-ranking.md](referencias/fontes-de-ranking.md) | No passo 3, para ver o ranking da categoria no dia |
| [referencias/ferramentas-abertas.md](referencias/ferramentas-abertas.md) | No passo 5, para cortar o que o agente lê |
| [exemplo-relatorio.md](exemplo-relatorio.md) | No passo 7, para o formato do relatório |
| `guias/MODELOS-POR-FORNECEDOR.md` (raiz do repositório) | No passo 2, para os nomes por fornecedor |

## Fora do escopo
- Trocar o modelo sem o ok do dono da equipe.
- Prometer porcentagem de economia sem medida.
- Escolher modelo pelo ranking geral; a escolha é sempre pela categoria do agente.
- Negociar plano ou contratar assinatura; a skill trabalha com o que a pessoa já tem.

## Fontes
- Rankings e licenças: [referencias/fontes-de-ranking.md](referencias/fontes-de-ranking.md).
- Ferramentas: [referencias/ferramentas-abertas.md](referencias/ferramentas-abertas.md), cada uma no repositório do autor.
- Lista pública de modelos e preços: [OpenRouter](https://openrouter.ai/models).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.4.0 | Novo padrão NAVE: critério de pronto em cada passo, rankings e ferramentas em referencias/, entrega, fora do escopo e fontes |
| 0.3.0 | Piso de qualidade por categoria de tarefa, fontes de ranking (Arena, Artificial Analysis, OpenRouter, LiveBench, SWE-bench, Aider, BFCL) e escopo de skills |
| 0.2.0 | Tabela de níveis para 10 fornecedores via OpenRouter, com script de atualização |
| 0.1.0 | Primeira versão: revisão em ciclo da equipe, níveis por fornecedor, ferramentas abertas e relatório |

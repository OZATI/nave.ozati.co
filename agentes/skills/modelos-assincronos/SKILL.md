---
name: modelos-assincronos
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Analisa uma tarefa antes de chamar a IA e decide o modo (agora ou em lote, sem ninguém esperando), o nível e o modelo do dia, estima o custo dos dois modos e monta o lote para enviar com ok. Use quando uma tarefa tiver muitos pedidos parecidos (classificar, resumir, traduzir, revisar, legendar, avaliar), quando ninguém precisar da resposta na hora, quando o custo de IA importar mais que a velocidade, ou quando alguém perguntar "o que essa tarefa precisa de modelo?".
---

# Modelos assíncronos · skill da NAVE

Assíncrono quer dizer: o pedido entra numa **fila**, roda em segundo plano e a resposta chega depois (minutos ou até 24 h), pela metade do preço na maioria dos modelos. Palavra-chave desta skill: **fila**. Antes de chamar qualquer modelo, pergunte "alguém está esperando essa resposta agora?". Se não está, a tarefa vai para a fila.

A skill vale o ano todo porque **não guarda nome de modelo nem preço**: lê o nível em `guias/modelos-por-nivel.json` e o preço do dia na lista pública do OpenRouter. Quando sai modelo novo, muda o JSON (skill economia-de-tokens) e esta skill já usa o novo.

## Quando usar
- Lote de pedidos parecidos: classificar comentários, resumir documentos, traduzir textos do site, revisar fichas, avaliar respostas, gerar descrições.
- Trabalho noturno ou de fim de semana: ninguém olha o resultado antes do dia seguinte.
- Pergunta "qual modelo e quanto custa essa tarefa?", mesmo que no fim ela rode agora.

Não é esta skill:
- Escolher o modelo fixo de um **agente**: use `economia-de-tokens`.
- Conversa com uma pessoa esperando, áudio, vídeo que não é do YouTube ou dado que não pode ficar guardado: rode no modo normal (síncrono).

## Regras
- Primeiro a ficha da tarefa, depois o modelo. Nunca o contrário.
- Nível mais baixo que acerta (simples, medio, avancado), com o piso de qualidade da `economia-de-tokens`: saúde, dinheiro, segurança e decisão difícil ficam no médio ou acima.
- Nome e preço de modelo vêm do JSON e da lista do dia. Não copie de memória nem desta página.
- Piloto antes do lote: 5 pedidos no modo normal, conferidos por uma pessoa.
- Enviar o lote gasta dinheiro: só com o ok do dono da equipe e com a chave guardada no cofre ou em variável de ambiente.
- Guarde os resultados assim que o lote terminar: o OpenRouter apaga depois de 30 dias.

## Passo a passo
1. **Ficha da tarefa.** Copie `exemplos/tarefa-exemplo.json` e preencha: o que é, quantos pedidos, tamanho médio de entrada e saída (em tokens; para a primeira conta use letras ÷ 4 e troque pelo número real que o piloto mostrar), alguém espera?, prazo em horas, tipo de entrada (texto, link de imagem, imagem colada, áudio, vídeo do YouTube, arquivo de vídeo), dado que não pode ficar guardado, precisa de busca na web, nível e limite de gasto.
   **Pronto quando:** a ficha está preenchida, e o que não se sabe está como "falta confirmar" no campo `observacoes`.
2. **Plano.** Rode `python3 skills/modelos-assincronos/scripts/planejar_lote.py ficha.json` na raiz do repositório. Ele decide o modo, explica o motivo, lista o modelo do nível em cada fornecedor e mostra o custo agora × em lote. Sem internet, use `--modelos arquivo.json` com uma lista salva antes.
   **Pronto quando:** existe a tabela do plano com modo, motivo, modelos e custo, e a data da lista de preços.
3. **Escolher o modelo.** Dentro do nível, prefira o fornecedor que a equipe já assina e que tem variante de lote. Em empate, o de melhor ranking na categoria da tarefa ([fontes-de-ranking.md](../economia-de-tokens/referencias/fontes-de-ranking.md)). O mais barato só ganha se passar no piloto.
   **Pronto quando:** um modelo escolhido, com o motivo em uma linha.
4. **Piloto.** Rode 5 pedidos reais no modo normal com o modelo escolhido e com o prompt final. Uma pessoa confere. Se 2 ou mais saírem ruins, suba um nível e repita.
   **Pronto quando:** 5 respostas conferidas, com nota "ok" ou o problema de cada uma.
5. **Montar o lote.** Coloque os pedidos num arquivo JSONL (uma linha por pedido, com `custom_id` e `input`) e rode `python3 skills/modelos-assincronos/scripts/montar_lote.py pedidos.jsonl --modelo <id> --instrucoes instrucoes.txt --saida lote.json`. As instruções fixas ficam iguais em todos os pedidos, o que ajuda o cache (o preço cai quando o começo do pedido se repete).
   **Pronto quando:** `lote.json` existe, o script disse "OK" e cada `custom_id` é único.
6. **Ok e envio.** Mostre ao dono da equipe o custo estimado (passo 2) e o piloto (passo 4). Com o ok, envie com o comando que o script imprime. A chave vem de `$OPENROUTER_API_KEY`, nunca escrita no arquivo.
   **Pronto quando:** o dono aprovou e o envio respondeu `202` com o id do lote anotado. Sem ok, a entrega para aqui, como rascunho.
7. **Acompanhar e salvar.** Espere pelo aviso (webhook) ou consulte o lote de tempos em tempos, com intervalo crescente. Ao terminar, confira `request_counts.failed`: um lote "completed" pode ter pedidos com erro. Refaça só os que falharam. Salve os resultados no projeto.
   **Pronto quando:** resultados salvos, pedidos com erro refeitos ou listados, e o custo real (`usage.cost`) anotado.
8. **Registro.** Anote em `MODELOS-ASSINCRONOS.md` do projeto: data, tarefa, modo, modelo, custo estimado e real, resultado do piloto e o que falta conferir.
   **Pronto quando:** a linha da rodada existe no registro.

## Entrega
- Ficha da tarefa, tabela do plano, piloto conferido, `lote.json` e, depois do envio, os resultados salvos.
- Na conversa: modo escolhido e por quê, modelo, custo estimado agora × lote, o que ficou sem conferir. Custo estimado é estimativa: diga "estimado" até ter o `usage.cost`.

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/modos-e-limites.md](referencias/modos-e-limites.md) | No passo 2, para entender o que não roda em lote e os prazos por fornecedor |
| [referencias/tipos-de-tarefa.md](referencias/tipos-de-tarefa.md) | No passo 1, para achar o nível e a categoria de tarefas comuns |
| [exemplos/tarefa-exemplo.json](exemplos/tarefa-exemplo.json) | No passo 1, como molde da ficha |
| [exemplos/pedidos-exemplo.jsonl](exemplos/pedidos-exemplo.jsonl) | No passo 5, como molde dos pedidos |
| `scripts/planejar_lote.py` | No passo 2 |
| `scripts/montar_lote.py` | No passo 5 |
| `guias/modelos-por-nivel.json` (raiz) | Fonte dos modelos por nível; muda pela skill economia-de-tokens |

## Fora do escopo
- Enviar lote, criar chave ou recarregar crédito sem o ok do dono da equipe.
- Trocar o modelo fixo de um agente (é da `economia-de-tokens`).
- Prometer prazo: o fornecedor diz "até 24 h"; a maioria termina em minutos, mas não há garantia.
- Gerar áudio ou editar imagem em lote (o OpenRouter não aceita).

## Fontes
- [OpenRouter · Batch API](https://openrouter.ai/docs/guides/features/batch-api) e [Batch quickstart](https://openrouter.ai/docs/batch-quickstart), lidos em 12/12/2026.
- [OpenRouter · lista pública de modelos](https://openrouter.ai/api/v1/models) (variantes `:batch`).
- [OpenAI · Batch API](https://developers.openai.com/api/docs/guides/batch) e [Anthropic · Message Batches](https://anthropic.com/news/message-batches-api), para quem usa a chave direta do fornecedor.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../guias/PADRAO-DE-SKILL.md).

## Versões
- **0.1.0 (12/12/2026):** primeira versão: ficha da tarefa, decisão agora × lote, custo pelos preços do dia, piloto, montagem do lote para o OpenRouter e registro.

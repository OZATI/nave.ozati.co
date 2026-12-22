# Modos e limites

Conferido em 12/12/2026 nas páginas oficiais (links no fim). Limites mudam: antes de um lote grande, abra a página de novo.

## Os três modos
| Modo | Quando | Preço | Prazo |
|---|---|---|---|
| **Agora** (síncrono) | Uma pessoa espera; conversa; áudio; dado que não pode ficar guardado | Preço normal | Segundos |
| **Lote** (batch) | Muitos pedidos, ninguém espera | Em geral 50% do normal; cada modelo mostra o seu | Até 24 h na maioria; Google AI Studio 48 h; Google Vertex 96 h. A maioria termina em minutos |
| **Fundo** (uma tarefa longa) | Um pedido só, que demora (ex.: agente de código que trabalha horas) | Preço normal | Até a tarefa acabar |

O modo "fundo" depende do fornecedor (ex.: o modo persistente do GPT-6.3 Astra no Codex e na Responses API, anunciado pela OpenAI em 12/12/2026). Esta skill só monta o lote; para o fundo, siga a documentação do fornecedor.

## O que não roda em lote no OpenRouter
| Não aceita | Faça assim |
|---|---|
| Pessoa esperando a resposta | Modo agora |
| Saída em áudio, edição de imagem | Modo agora |
| Entrada de áudio, vídeo que não é do YouTube | Modo agora (ou link público de áudio no endpoint de transcrição) |
| Imagem colada (base64) | Link público `https` da imagem; base64 só em contas liberadas |
| Busca web do OpenRouter (`:online`) | Ferramenta de busca do próprio fornecedor, ou modo agora |
| Retenção zero de dados (ZDR) | Modo agora: o lote guarda os dados por 30 dias |
| Escolher ordem de fornecedor (`order`, `sort`) | `provider.only` |
| Dados só no Brasil ou na Europa | O lote roda nos EUA; modo agora com o fornecedor certo |

## Regras do envio (OpenRouter)
- `POST https://openrouter.ai/api/v1/batches` com `endpoint`, `model` e `requests` (`custom_id` + `body`). Um modelo e um endpoint por lote.
- `endpoint`, `model`, `provider` e `callback_url` vêm **antes** de `requests` no JSON; senão, erro 400. O `montar_lote.py` já escreve nessa ordem.
- Até 200 MB por lote. Número de pedidos e lotes ao mesmo tempo variam por conta: erro 413 divide o lote; 429 espera.
- `202` quer dizer "guardado", não "válido". O lote pode virar `failed` depois; leia `error.message`.
- O OpenRouter estima o custo antes e recusa com 402 se o saldo não cobre. Sem limite de saída no pedido, ele estima 1.024 tokens de saída por pedido.
- Resultados não vêm na ordem: junte pelo `custom_id`.
- Status: `validating → in_progress → finalizing → completed` (ou `failed`, `expired`, `cancelled`).
- Cancelar só funciona em lotes da OpenAI e do Google Vertex, e só se a conta tiver isso ligado. Nos outros, espere terminar.
- Resultados ficam 30 dias. Apagar o lote apaga na hora.
- O OpenRouter diz que os endpoints de lote não treinam com os dados.

## Chave direta do fornecedor
Quem usa a chave da OpenAI ou da Anthropic sem o OpenRouter também tem lote com 50% de desconto e janela de 24 h. O formato do arquivo muda (a OpenAI usa arquivo JSONL enviado antes); siga a página do fornecedor. Gemini direto: falta confirmar desconto e prazo na página do Google.

## Fontes
- [OpenRouter · Batch API](https://openrouter.ai/docs/guides/features/batch-api)
- [OpenRouter · Batch quickstart](https://openrouter.ai/docs/batch-quickstart)
- [OpenAI · Batch API](https://developers.openai.com/api/docs/guides/batch) e [FAQ](https://help.openai.com/en/articles/9197833-batch-api-faq)
- [Anthropic · Message Batches API](https://anthropic.com/news/message-batches-api)

# Modelos por fornecedor

Cada astronauta tem um **nível** (campo `modelo.nivel` do AGENTE.md): Simples, Médio ou Avançado. Esta tabela diz qual modelo usar em cada fornecedor. Os nomes técnicos são os do [OpenRouter](https://openrouter.ai/models), uma porta única para modelos americanos, chineses e europeus.

Conferido na lista pública do OpenRouter em 09/12/2026. Preço do OpenRouter em dólar por 1 milhão de tokens (entrada / saída), só para comparar; muda sem aviso, confira no dia. A escolha do nível é sugestão inicial pela descrição de cada fornecedor: teste no seu caso.

Na assinatura direta do fornecedor (Claude, ChatGPT, Gemini, Kimi etc.), use o modelo da mesma família.


## Simples
Tarefa curta e repetida, com regra clara: publicar, organizar, resumir, rodar teste.

| Fornecedor | Modelo no OpenRouter | Preço (entrada / saída) |
|---|---|---|
| Claude (Anthropic) | `anthropic/claude-haiku-5.5` | US$ 0,10 / 0,50 |
| ChatGPT (OpenAI) | `openai/gpt-6-luna` | US$ 0,10 / 0,50 |
| Gemini (Google) | `google/gemini-3.5-flash-lite` | US$ 0,30 / 2,50 |
| Grok | sem opção neste nível | — |
| Kimi (Moonshot) | sem opção neste nível | — |
| DeepSeek | `deepseek/deepseek-v4.1-flash` | US$ 0,12 / 0,48 |
| Qwen (Alibaba) | `qwen/qwen3.8-flash` | US$ 0,11 / 0,38 |
| GLM (Z.ai) | `z-ai/glm-5.3-flash` | US$ 0,04 / 0,18 |
| MiniMax | `minimax/minimax-m3.1-flash` | US$ 0,07 / 0,30 |
| Mistral | sem opção neste nível | — |

## Médio
Trabalho do dia a dia: escrever, corrigir código, pesquisar com fontes, atender.

| Fornecedor | Modelo no OpenRouter | Preço (entrada / saída) |
|---|---|---|
| Claude (Anthropic) | `anthropic/claude-sonnet-5.5` | US$ 2,00 / 10,00 |
| ChatGPT (OpenAI) | `openai/gpt-6.2-sol` | US$ 2,00 / 10,00 |
| Gemini (Google) | `google/gemini-4-hydrogen` | US$ 1,50 / 7,50 |
| Grok | `x-ai/grok-4.3` | US$ 1,25 / 2,50 |
| Kimi (Moonshot) | `moonshotai/kimi-k3.1-pro` | US$ 0,25 / 8,10 |
| DeepSeek | `deepseek/deepseek-v4-pro-0813` | US$ 0,13 / 4,40 |
| Qwen (Alibaba) | `qwen/qwen3.7-plus` | US$ 0,22 / 0,88 |
| GLM (Z.ai) | `z-ai/glm-5.3` | US$ 0,07 / 1,40 |
| MiniMax | `minimax/minimax-m3` | US$ 0,30 / 1,20 |
| Mistral | `mistralai/mistral-medium-3-5` | US$ 1,50 / 7,50 |

## Avançado
Decisão difícil por pouco tempo: arquitetura, revisão de risco, plano técnico.

| Fornecedor | Modelo no OpenRouter | Preço (entrada / saída) |
|---|---|---|
| Claude (Anthropic) | `anthropic/claude-opus-5.5` | US$ 4,00 / 20,00 |
| ChatGPT (OpenAI) | `openai/gpt-6.2-astra` | US$ 8,00 / 40,00 |
| Gemini (Google) | `google/gemini-4-argon` | US$ 4,00 / 20,00 |
| Grok | `x-ai/grok-4.7` | US$ 2,00 / 6,00 |
| Kimi (Moonshot) | `moonshotai/kimi-k3.1-pro` | US$ 0,25 / 8,10 |
| DeepSeek | sem opção neste nível | — |
| Qwen (Alibaba) | `qwen/qwen4-max` | US$ 1,42 / 4,27 |
| GLM (Z.ai) | `z-ai/glm-5.4` | US$ 1,40 / 4,40 |
| MiniMax | `minimax/minimax-m4` | US$ 0,80 / 3,10 |
| Mistral | `mistralai/mistral-large-4-0` | US$ 0,70 / 2,10 |

## Como atualizar
1. Edite `guias/modelos-por-nivel.json` (um nome técnico por fornecedor e nível).
2. Rode `python3 ferramentas/gerar-modelos.py`.
3. Modelo marcado "SUMIU" saiu do OpenRouter: troque pelo sucessor.
4. A skill `economia-de-tokens` faz isso a cada revisão.

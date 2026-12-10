# Fontes de ranking

Aberto no passo 3 e no Piso de qualidade, para escolher modelo por categoria.

Rankings mudam toda semana. A skill aponta para a fonte; não guarda posições nem notas.

| Fonte | O que mede | Como acessar | Uso e crédito |
|---|---|---|---|
| [Arena](https://arena.ai/leaderboard) (antigo LMArena) | Votos de pessoas reais em comparações às cegas: Text, WebDev, Vision, Document, Search, Agent, imagem e vídeo, com custo por tarefa no índice de agentes | Página pública | Citar a Arena e a data |
| [Artificial Analysis](https://artificialanalysis.ai) | Qualidade, preço e velocidade por modelo | API gratuita com chave ([referência](https://artificialanalysis.ai/api-reference)) | Crédito obrigatório a artificialanalysis.ai |
| [OpenRouter Rankings](https://openrouter.ai/rankings) | Quais modelos as pessoas mais usam, por tarefa | Página pública; lista de modelos e preços em API sem chave | Citar o OpenRouter |
| [LiveBench](https://livebench.ai) ([código](https://github.com/LiveBench/LiveBench)) | Perguntas novas todo mês, para o modelo não "decorar" a prova | Página e código aberto | Apache-2.0 |
| [SWE-bench](https://www.swebench.com) ([código](https://github.com/SWE-bench/SWE-bench)) | Resolver problemas reais de repositórios do GitHub | Página e código aberto | MIT |
| [Aider leaderboards](https://aider.chat/docs/leaderboards/) ([código](https://github.com/Aider-AI/aider)) | Editar código em várias linguagens | Página e código aberto | Apache-2.0 |
| [BFCL](https://gorilla.cs.berkeley.edu/leaderboard.html) ([código](https://github.com/ShishirPatil/gorilla)) | Chamar ferramentas e funções do jeito certo | Página e código aberto | Apache-2.0 |
| [Open LLM Leaderboard](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard) | Modelos abertos (para rodar no próprio computador) | Página pública | Citar a Hugging Face; conferir se segue atualizado |

Cuidado ao ler ranking: diferença pequena entre modelos é empate; prova pública pode ter vazado para o treino; o ranking mede o caso médio, não o seu. Por isso a regra 3 do piso (teste real) vale mais que qualquer posição.

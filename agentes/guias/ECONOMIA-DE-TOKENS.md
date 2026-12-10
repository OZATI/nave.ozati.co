# Economia de tokens

Token é a unidade que a IA cobra: cada palavra lida ou escrita gasta. Três jeitos de gastar menos, do mais simples ao mais técnico.

Para revisar a equipe inteira de agentes (qualquer fornecedor) e repetir a revisão quando ela crescer, use a skill [economia-de-tokens](../skills/economia-de-tokens/SKILL.md).

## 1. O modelo certo para cada tarefa
| Nível | No Claude | Quem usa | Por quê |
|---|---|---|---|
| Simples | Haiku 5.5 | Deploy, Scrum Master, rodar testes | Tarefa curta e repetitiva |
| Médio | Sonnet 5.5 | Frontend, Backend, Full stack, QA, DevOps, CI/CD, UX | Escrever e corrigir código |
| Avançado | Opus 5.5 | Tech Lead | Arquitetura e revisão de risco, por pouco tempo |

Em outros fornecedores (ChatGPT, Gemini, Grok, Kimi, DeepSeek, Qwen, GLM, MiniMax, Mistral), veja [MODELOS-POR-FORNECEDOR.md](MODELOS-POR-FORNECEDOR.md), com os nomes do OpenRouter.

## 2. Ferramentas abertas que ajudam
Conferidas no GitHub em 09/12/2026. Comandos de instalação: conferir no README antes de rodar.

| Ferramenta | O que faz | Licença | Instalar |
|---|---|---|---|
| [caveman](https://github.com/JuliusBrussee/caveman) | Skill e proxy local: respostas mais curtas e saída de ferramentas menor | Apache-2.0 | Ver o README do projeto |
| [Repomix](https://github.com/yamadashy/repomix) | Empacota só as pastas certas do projeto num arquivo para a IA | MIT | `npx repomix` |
| [Serena](https://github.com/oraios/serena) | Busca no código por função e classe, sem ler o arquivo inteiro (MCP) | conferir | Ver o README do projeto |
| [Claude Code Router](https://github.com/musistudio/claude-code-router) | Manda cada tarefa para o modelo mais barato que dá conta | MIT | `npm install -g @musistudio/claude-code-router` |
| [LiteLLM](https://github.com/BerriAI/litellm) | Uma porta única para vários modelos, com controle de custo | conferir | `pip install 'litellm[proxy]'` |
| [RouteLLM](https://github.com/lm-sys/RouteLLM) | Escolhe sozinho entre modelo barato e caro por pergunta | Apache-2.0 | `pip install "routellm[serve,eval]"` |
| [LLMLingua](https://github.com/microsoft/LLMLingua) | Comprime o texto enviado à IA | MIT | `pip install llmlingua` |

Ainda não conferido: ccusage (mostra quanto o Claude Code gastou) e three-man-team (time de 3 agentes pensado para gastar pouco).

## 3. Hábitos
- Ler só o que a tarefa pede; buscar em vez de abrir tudo.
- Respostas curtas: o que mudou, a prova, o que falta.
- Começar conversa nova a cada tarefa grande; conversa longa relê tudo a cada mensagem.
- Passar para o astronauta certo em vez de insistir.

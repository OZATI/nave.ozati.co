# Agentes que transformam comentário em PR

Licenças conferidas na API do GitHub e páginas lidas em 12/12/2026. Preço e plano mudam: confira no site de cada um na hora de usar.

| Agente | Como é chamado | Onde roda | Licença | O que a documentação diz sobre o PR |
|---|---|---|---|---|
| [Claude Code Action](https://github.com/anthropics/claude-code-action) | Menção `@claude` (frase pode mudar com `trigger_phrase`), atribuir a issue, rótulo ou `prompt` fixo no workflow | No runner do próprio repositório, com chave da Anthropic ou de Bedrock, Vertex AI ou Foundry | MIT | Não cria PR sozinho: faz commit numa branch (prefixo padrão `claude/`) e deixa um link; a pessoa clica e cria o PR |
| [Agente de nuvem do Copilot](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent) | Pela interface do GitHub e do Copilot | Na nuvem do GitHub, dentro do plano Copilot | Serviço do GitHub | Cria PR "para você revisar"; regras da `main` (ruleset) podem impedir que ele crie ou atualize PR |
| [OpenHands](https://github.com/OpenHands/OpenHands) | Conforme a integração instalada | Local ou servidor próprio | MIT | Ver a documentação do projeto |
| [SWE-agent](https://github.com/SWE-agent/SWE-agent) | Recebe uma issue e tenta resolver | Local ou servidor próprio | MIT | Ver a documentação do projeto |

## Como escolher
1. O time já paga Claude ou Copilot? Use o que já tem.
2. Precisa rodar sem sair da infraestrutura da empresa? Claude Code Action (runner do repositório) ou OpenHands e SWE-agent em servidor próprio.
3. Qualquer que seja: a saída precisa terminar em PR em rascunho. Se o agente não deixa configurar isso, a pessoa cria o PR em rascunho a partir da branch.

## Claude Code Action, instalação
- O caminho mais curto, segundo o README: no Claude Code, rodar `/install-github-app`, que guia o app e os *secrets*. Só administrador do repositório consegue.
- Esse atalho vale para quem usa a API da Anthropic direto; Bedrock, Vertex AI e Foundry têm guia próprio no repositório.
- No workflow, a chave entra como `anthropic_api_key: ${{ secrets.ANTHROPIC_API_KEY }}` (ou `claude_code_oauth_token`).
- O exemplo de workflow está em `docs/usage.md` do repositório da ação; copie de lá, porque as entradas mudam entre versões.

## Fontes
- https://github.com/anthropics/claude-code-action
- https://github.com/anthropics/claude-code-action/blob/main/docs/usage.md
- https://github.com/anthropics/claude-code-action/blob/main/docs/security.md
- https://docs.github.com/en/copilot/how-tos/use-copilot-agents/cloud-agent
- https://github.com/OpenHands/OpenHands
- https://github.com/SWE-agent/SWE-agent

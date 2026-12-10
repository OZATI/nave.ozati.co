# Onde cada plataforma lê instruções e skills

As pastas mudam com as versões. Confira na documentação oficial da plataforma antes de gravar; a tabela é ponto de partida, não verdade.

| Plataforma | Instruções do projeto | Skills | Documentação |
|---|---|---|---|
| Claude Code | `CLAUDE.md` | `.claude/skills/<nome>/SKILL.md` | https://docs.claude.com/en/docs/claude-code/skills |
| Codex (OpenAI) | `AGENTS.md` | conferir na documentação | https://developers.openai.com/codex |
| Cursor | `.cursor/rules/` ou `AGENTS.md` | conferir na documentação | https://docs.cursor.com |
| GitHub Copilot | `.github/copilot-instructions.md` ou `AGENTS.md` | conferir na documentação | https://docs.github.com/en/copilot |
| OpenBot | Perfil do agente e `AGENTS.md` | Skills locais da plataforma | Configurações do próprio app |
| Outra | `AGENTS.md` (formato aberto) | Pasta `skills/` no projeto | https://agents.md/ |

## Regra
Na dúvida, grave `AGENTS.md`: é o formato aberto que várias plataformas leem. A linha a acrescentar:

```markdown
Configuração da NAVE neste projeto: docs/nave/config.md. Leia antes de usar qualquer skill da NAVE.
```

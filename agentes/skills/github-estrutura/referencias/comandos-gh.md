# Comandos do dia a dia (gh)

Aberto quando o agente vai abrir issue, branch ou PR pela linha de comando.

```bash
gh issue create --title "fix: plural errado no carrinho" --label bug
git switch -c fix/plural-carrinho
git commit -m "fix: usa regra de plural do idioma no carrinho"
git push -u origin fix/plural-carrinho
gh pr create --fill --base main          # abre o PR com o modelo
gh pr checks --watch                      # acompanha o CI
gh pr view --comments                     # lê a revisão
```
Manual completo: https://cli.github.com/manual/

## Caminho de uma mudança

```mermaid
flowchart LR
  A[Issue com critério de pronto] --> B[Branch tipo/assunto]
  B --> C[Commits no padrão Conventional Commits]
  C --> D[PR com o modelo preenchido]
  D --> E[CI: build, testes, lint]
  E -- falhou --> C
  E -- passou --> F[Revisão do CODEOWNER]
  F -- pede ajuste --> C
  F -- aprova --> G[Merge por pessoa, squash]
  G --> H[Release automático]
```

| Etapa | Padrão |
|---|---|
| Issue | Título curto, o problema, o critério de pronto, rótulo (`bug`, `melhoria`, `docs`) |
| Branch | `tipo/assunto-curto`: `feat/login-github`, `fix/plural-carrinho` |
| Commit | [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat: ...`, `fix: ...`, `docs: ...`; `!` ou `BREAKING CHANGE:` quando quebra compatibilidade |
| PR | Liga a issue (`Closes #12`), diz o que mudou, como testar, prints, o que não foi conferido |
| Merge | Squash: um commit por PR na `main`, com a mensagem no padrão |
| Versão | [SemVer](https://semver.org/lang/pt-BR/): `fix` sobe o patch, `feat` sobe o minor, quebra sobe o major |

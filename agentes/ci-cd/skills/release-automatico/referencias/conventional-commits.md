# Conventional Commits, o que importa para a versão

Especificação 1.0.0, em português, conferida em 12/12/2026 (licença CC BY 3.0).

## Forma
```
<tipo>[escopo opcional]: <descrição>

[corpo opcional]

[rodapé(s) opcional(is)]
```

## O que cada tipo faz com a versão
| Mensagem | Versão (SemVer) | Exemplo |
|---|---|---|
| `fix:` | PATCH (1.4.2 → 1.4.3) | `fix: corrige total do carrinho com cupom` |
| `feat:` | MINOR (1.4.2 → 1.5.0) | `feat(login): entra com GitHub` |
| `!` antes dos dois pontos, ou rodapé `BREAKING CHANGE:` | MAJOR (1.4.2 → 2.0.0) | `feat!: remove a API v1` |
| `build`, `chore`, `ci`, `docs`, `style`, `refactor`, `perf`, `test` | Nenhuma, salvo se tiver quebra | `docs: explica instalação` |

Os tipos da última linha são os recomendados pelo `@commitlint/config-conventional`, citado pela especificação; o projeto pode combinar outros.

## Como fazer o time seguir sem esforço
- Merge por squash com o **título do PR** no padrão: cada PR vira um commit certo na `main`, mesmo que os commits da branch sejam bagunçados.
- Um check no CI que confere o título do PR (opcional; escolher a ação com o time e conferir a licença).
- O modelo de PR da skill github-estrutura já lembra o padrão.

## Fontes
- https://www.conventionalcommits.org/pt-br/v1.0.0/
- https://semver.org/lang/pt-BR/

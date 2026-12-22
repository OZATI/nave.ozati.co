# semantic-release

Ferramenta de código aberto (MIT). README e documentação conferidos em 12/12/2026. A documentação antiga no GitBook avisa que foi descontinuada; a atual está em https://semantic-release.org/.

## Como funciona
- Roda no CI depois de cada build verde na branch de release.
- Calcula a próxima versão pelos commits, escreve as notas e **publica** o pacote, tudo na mesma rodada.
- Por padrão usa a convenção de commits do Angular: `fix` sobe o PATCH, `feat` sobe o MINOR, rodapé `BREAKING CHANGE:` sobe o MAJOR.

## Diferença para o release-please
| | release-please | semantic-release |
|---|---|---|
| Quem aprova a versão | Uma pessoa, ao fazer merge do PR de versão | Ninguém em separado: o merge do PR de código já solta a versão |
| Publica no registro | Não (job separado) | Sim, com plugins |
| Licença | Apache-2.0 | MIT |

Na NAVE, quem publica para cliente espera o ok de uma pessoa. Com semantic-release, esse ok é o merge na branch de release: deixe isso escrito no CONTRIBUTING e garanta que a branch é protegida.

## O que precisa no CI
- Rodar só depois de **todos** os jobs de teste passarem.
- `GH_TOKEN` ou `GITHUB_TOKEN` com permissão de criar tag.
- `NPM_TOKEN` (ou o do registro usado) em *secret*, se for publicar.

## Fontes
- https://github.com/semantic-release/semantic-release
- https://semantic-release.org/
- https://semantic-release.gitbook.io/semantic-release/usage/ci-configuration

---
name: release-automatico
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Faz o número da versão e as notas do que mudou saírem sozinhos das mensagens de commit, com uma pessoa aprovando cada versão. Use quando o projeto tem versões ou CHANGELOG, quando as notas de release são escritas de memória, ou quando o time quer padronizar mensagens de commit.
---

# Release automático

Cada vez que uma versão nova sai, o número (1.4.2) e a lista do que mudou são montados a partir das mensagens de commit, não da memória de alguém. A palavra que guia esta skill é **rastro**: cada linha das notas aponta para um commit, e cada número de versão tem um motivo escrito.

## Quando usar
- Projeto que publica versões (biblioteca, app, API) e escreve notas à mão.
- CHANGELOG atrasado ou que ninguém confia.
- Time que quer adotar Conventional Commits.

Antes, o projeto precisa de CI verde (skill `pipeline-minimo`) e merge por squash com título de PR no padrão (skill compartilhada [github-estrutura](../../../../skills/github-estrutura/SKILL.md), passo 6).

## Regras
- Mensagens no padrão Conventional Commits: `fix:` sobe o PATCH, `feat:` sobe o MINOR, `!` ou rodapé `BREAKING CHANGE:` sobe o MAJOR. Detalhes em [conventional-commits.md](referencias/conventional-commits.md).
- Ferramenta padrão: release-please (Apache-2.0), que abre um PR de versão. O merge desse PR por uma pessoa é a aprovação da versão.
- Publicar em loja, registro de pacotes ou produção espera o ok de uma pessoa, mesmo com tudo automático.
- Use o modelo compartilhado [release.yml](../../../../skills/github-estrutura/modelos/workflows/release.yml) e troque só o tipo do projeto.
- O token do workflow tem só o que a ferramenta pede; token pessoal ou de app, quando preciso, fica em *secret*.
- Número de versão e data vêm da ferramenta. Nunca escreva um número à mão para "acertar".

## Passo a passo
1. **Ler o histórico.** Ver a última tag, o CHANGELOG e as últimas mensagens de commit da `main` (`git log --oneline`, `git tag`).
   **Pronto quando:** há a versão atual anotada (ou "sem versão") e uma amostra de 20 commits com quantos seguem o padrão.
2. **Combinar o padrão de commit.** Se a amostra não segue Conventional Commits, propor ao time: título de PR no padrão e merge por squash, para que cada PR vire um commit certo na `main`. Opcional: um check que confere o título do PR.
   **Pronto quando:** o padrão está escrito no CONTRIBUTING e o Tech Lead aprovou.
3. **Escolher a ferramenta.** release-please quando o time quer revisar cada versão num PR; semantic-release quando o time já usa e quer publicar a cada merge. Comparar em [release-please.md](referencias/release-please.md) e [semantic-release.md](referencias/semantic-release.md).
   **Pronto quando:** a ferramenta está escolhida, com o tipo do projeto (`node`, `python`, `simple` etc.) e onde fica o número da versão.
4. **Escrever o workflow.** Copiar o [release.yml](../../../../skills/github-estrutura/modelos/workflows/release.yml), ajustar `release-type` e permissões conforme o README da ação. Se a versão atual existe, registrar no arquivo de manifesto para a ferramenta partir dela.
   **Pronto quando:** o workflow está numa branch com PR e nenhum valor secreto escrito.
5. **Ver o primeiro PR de versão.** Depois do merge do workflow e de um commit `fix:` ou `feat:`, a ferramenta abre o PR de versão.
   **Pronto quando:** o PR de versão existe, o número proposto bate com a regra do padrão e as notas listam os commits certos. Se o CI não rodou nesse PR, ver a nota de token em [release-please.md](referencias/release-please.md).
6. **Primeira versão com pessoa.** Uma pessoa revisa as notas e faz o merge do PR de versão.
   **Pronto quando:** existe a tag, a release no GitHub e o CHANGELOG atualizado, com o link de cada um.
7. **Ligar a publicação (se houver).** Publicar em registro ou loja é um job separado, que roda depois da release e usa *secret* próprio. Combinar com o Deploy quem aprova.
   **Pronto quando:** a publicação rodou uma vez com ok da pessoa, ou está anotado que o projeto não publica.

## Entrega
```
Ferramenta: <release-please/semantic-release> · tipo <...>
Padrão de commit: <combinado em CONTRIBUTING, link>
Versão atual: <x.y.z> → proposta: <x.y.z> (motivo: <feat/fix/quebra>)
PR de versão: <link> · aprovado por <pessoa>
Release: tag <...> · <link da release> · CHANGELOG <link>
O que não conferi: <ex.: publicação no npm; monorepo>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/conventional-commits.md](referencias/conventional-commits.md) | Passo 2, para combinar o padrão de mensagem |
| [referencias/release-please.md](referencias/release-please.md) | Passos 3 a 6, ferramenta padrão |
| [referencias/semantic-release.md](referencias/semantic-release.md) | Passo 3, quando o time já usa ou quer publicar a cada merge |
| [exemplos/primeira-versao-ficticia.md](exemplos/primeira-versao-ficticia.md) | Para ver o PR de versão e a entrega |
| [github-estrutura](../../../../skills/github-estrutura/SKILL.md) | Modelo `release.yml`, merge squash, CONTRIBUTING |

## Fora do escopo
- Reescrever o histórico antigo para caber no padrão.
- Monorepo com muitos pacotes: começa com um; os outros entram quando um caso real pedir.
- Assinatura de app e envio para lojas (Deploy).
- Marketing da versão (texto para cliente, post).

## Fontes
- Conventional Commits 1.0.0 (CC BY 3.0): https://www.conventionalcommits.org/pt-br/v1.0.0/
- SemVer: https://semver.org/lang/pt-BR/
- release-please (Apache-2.0): https://github.com/googleapis/release-please
- release-please-action (Apache-2.0): https://github.com/googleapis/release-please-action
- semantic-release (MIT): https://github.com/semantic-release/semantic-release e documentação em https://semantic-release.org/
- `GITHUB_TOKEN` e novas rodadas: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow
- Livro: *Continuous Delivery* (Humble, Farley, 2010), em `../../AGENTE.md`.
- Formato inspirado nas skills de Matt Pocock, https://github.com/mattpocock/skills (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 7 passos com critério de pronto, release-please como padrão, semantic-release como alternativa, exemplo fictício |

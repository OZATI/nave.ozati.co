# release-please

Ferramenta do Google (Apache-2.0), mantida em googleapis. README da ferramenta e da ação conferidos em 12/12/2026.

## Como funciona
1. A cada merge na `main`, lê os commits novos no padrão Conventional Commits.
2. Mantém aberto um **PR de versão**, atualizado a cada merge, com o número novo e as notas.
3. Quando uma pessoa faz o merge desse PR, a ferramenta atualiza CHANGELOG e arquivos de versão, cria a tag e a release no GitHub.

Não publica em gerenciador de pacotes (npm, PyPI etc.): isso é um job separado (passo 7 da skill).

## Workflow
Parta do modelo compartilhado `skills/github-estrutura/modelos/workflows/release.yml` (raiz do repositório da NAVE). O README da ação mostra:
- gatilho em `push` na `main`;
- `uses: googleapis/release-please-action@v4`;
- `release-type` conforme o projeto;
- permissões `contents: write`, `pull-requests: write` e `issues: write` (o modelo compartilhado traz as duas primeiras; confira no README se a sua versão da ação pede a terceira).

## Tipos de projeto
Há estratégia para Node.js, Python, Go, Java, Maven, Rust, Ruby, PHP, Dart, Elixir, Helm, Terraform, Expo, R, OCaml, Bazel, entre outros, e `simple` (um arquivo `version.txt`). Lista atual no README.

## Configuração avançada
- `release-please-config.json`: opções (passado pela entrada `config-file`).
- `.release-please-manifest.json`: versão atual de cada pacote (entrada `manifest-file`). Útil para partir da versão que o projeto já tem.
- Forçar um número: rodapé `Release-As: 2.0.0` num commit na `main`.

## Nota de token
O `GITHUB_TOKEN` padrão não dispara novas rodadas de workflow para os PRs e tags que a ferramenta cria. Resultado: o CI pode não rodar no PR de versão, e um workflow que espera a release não dispara. A documentação sugere um token pessoal guardado em *secret* e passado na entrada `token`; um token de GitHub App também serve. Criar esse token é com a pessoa dona do repositório.

## Fontes
- https://github.com/googleapis/release-please
- https://github.com/googleapis/release-please-action
- https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow

# act: GitHub Actions no computador

act (MIT, nektos/act) lê `.github/workflows/` e roda cada job num contêiner, usando o Docker. README e guia conferidos em 12/12/2026.

## Instalação
Siga o guia oficial em https://nektosact.com (há pacote para vários sistemas). Precisa do Docker rodando.

## Comandos
| Para | Comando |
|---|---|
| Listar jobs de um evento | `act -l pull_request` |
| Rodar o evento `pull_request` | `act pull_request` |
| Rodar um job pelo nome | `act -j testes` (sem evento, usa `push`) |
| Segredo avulso (pede o valor sem mostrar) | `act -s MEU_SEGREDO` |
| Segredos de arquivo | `act --secret-file .secrets` |
| Variáveis de arquivo | `act --var-file .vars` |
| Ligar o servidor de artefatos | `act --artifact-server-path $PWD/.artifacts` |

Evite `act -s NOME=valor`: o valor fica no histórico do terminal.

## O que o act não imita (lista oficial)
Planejado, ainda não feito:
- `concurrency` e `run-name` são ignorados.
- Resumo do passo (`GITHUB_STEP_SUMMARY`), *problem matchers* e anotações são descartados.
- O contexto `github` vem incompleto.
- Cancelar passos não funciona.
- `permissions`, `timeout-minutes`, `continue-on-error` e `environment` do job são ignorados; segredo por ambiente de deploy não existe.
- Ação em Node precisa de um `node` no contêiner ou na máquina.
- Não há URL de OpenID Connect (login sem senha na nuvem não funciona).

Não planejado: contexto do Docker.

Outras diferenças do guia de uso:
- Servidor de artefatos não sobe sozinho (use `--artifact-server-path`).
- `if` no nível do job não pode usar o contexto `env`.

## O que isso quer dizer na prática
- Permissão do token não é testada localmente: confira na rodada da nuvem.
- Job em `macos-latest` ou `windows-latest` não é imitado; deixe para a nuvem.
- Cache e artefatos se comportam diferente; tempo local não prevê tempo na nuvem.

## Fontes
- https://github.com/nektos/act
- https://nektosact.com/usage/index.html
- https://nektosact.com/not_supported.html

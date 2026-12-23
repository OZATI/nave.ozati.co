# Coletar os dados

Do mais barato para o mais caro. Use o que o projeto tem; anote a fonte de cada coluna. Confira as opções com `--help` na versão instalada.

## Deploys
| Onde o deploy acontece | De onde tirar |
|---|---|
| Esteira no GitHub Actions | `gh run list --workflow <deploy.yml> --branch main --limit 200 --json createdAt,updatedAt,conclusion,headSha,url` e filtrar o período |
| Versões com tag ou release | `gh release list --limit 100 --json tagName,publishedAt` ou `git tag --sort=creatordate --format='%(creatordate:iso) %(refname:short)'` |
| Vercel, Netlify, Hostinger | Lista de deploys no painel (Hostinger: **All deployments**, com branch, commit, data e status) |
| Deploy manual | Registro do Deploy (entregas do `deploy-minimo`) |

## Commits de cada deploy (tempo até produção)
```
git log --format='%H %cI' <tag anterior>..<tag do deploy>
```
Cada linha dá o commit e a hora. Tempo até produção do commit = hora do deploy menos hora do commit. Se o time faz squash no merge, use a hora do primeiro commit do PR (`gh pr view <n> --json commits`).

## Falhas, rollbacks e retrabalho
| Sinal | De onde tirar |
|---|---|
| Rollback | Entregas da skill `rollback`; commits com "Revert" (`git log --grep '^Revert' --format='%h %cI %s'`) |
| Correção urgente | PRs ou issues com a etiqueta combinada (`gh pr list --state merged --label hotfix --json number,mergedAt,title`) |
| Incidente | Documentos e postmortems de `incidente-e-postmortem` |

## Recuperação
Do documento do incidente ou da entrega do `rollback`: linha do tempo com hora do deploy e hora da volta conferida.

## Montar a tabela
```
| data | versão | commits | tempo até produção (mediana) | falhou? | recuperou em | retrabalho? | fonte |
```
Uma linha por deploy. Com a tabela pronta, as cinco contas saem dela.

## Sem dado nenhum
Comece pelo [DORA Quick Check](https://dora.dev/quickcheck/): cinco perguntas de múltipla escolha que dão uma linha de base em menos de um minuto, e combine com o time como registrar deploys a partir de agora.

## Fontes
- [gh run list](https://cli.github.com/manual/gh_run_list), [gh release list](https://cli.github.com/manual/gh_release_list)
- [Hostinger, histórico de deploys pelo Git](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)
- [DORA, armadilhas e por onde começar](https://dora.dev/guides/dora-metrics/)

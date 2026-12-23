# De onde vem cada linha

Leia só o que mudou desde o último resumo. Conector ou linha de comando primeiro; navegador só para conferir.

| Linha | Fonte principal | Como ler |
|---|---|---|
| Feito | Quadro, coluna "feito" com data de hoje ou de ontem | Skill `quadro`; no Markdown, a coluna Prova |
| Em curso | Quadro, colunas "fazendo" e "revisão" | Skill `quadro` |
| Bloqueado | Marca de bloqueio no quadro; CI vermelho; pergunta sem resposta no canal | Quadro, esteira e canal |
| Quem destrava | O campo "quem destrava" do bloqueio; se faltar, o dono da área (ver o `AGENTE.md` do astronauta) | Quadro |
| Foco de hoje | Topo da coluna "a fazer" e a meta do ciclo | Quadro e anotação do planejamento do ciclo |

## Comandos úteis no GitHub
Confira as opções na página de cada comando; elas mudam com as versões do `gh`.

| Para saber | Comando |
|---|---|
| PRs abertos | `gh pr list --state open --json number,title,author,isDraft,updatedAt` |
| PRs juntados recentemente | `gh pr list --state merged --limit 20 --json number,title,mergedAt` |
| Esteira que falhou | `gh run list --status failure --limit 10 --json displayTitle,headBranch,createdAt,url` |
| Cartões do projeto | `gh project item-list <número> --owner <dono> --format json` |

Documentação: [gh pr list](https://cli.github.com/manual/gh_pr_list), [gh run list](https://cli.github.com/manual/gh_run_list), [gh project](https://cli.github.com/manual/gh_project).

## Canal do time
- Leia só as mensagens desde o último resumo e só as que pedem algo ou avisam bloqueio.
- Não copie conversa para o resumo. Transforme em item com cartão: "PR #9 espera revisão do QA".
- Pedido que não tem cartão: avise na linha "Bloqueado" ou crie o cartão com a skill `quadro`, se tiver permissão.

## Quando a fonte falha
- Quadro sem acesso: diga no rodapé "não consegui ler o quadro" e não monte o resumo de memória.
- CI ou canal sem acesso: siga com o quadro e cite o que faltou em "Não conferi".

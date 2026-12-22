# Volta por plataforma

Do caminho mais rápido para o mais lento. Use o primeiro que a plataforma do cliente oferece. Os comandos de ida estão em `../../deploy-minimo/referencias/comandos-por-plataforma.md`.

| Onde roda | Volta mais rápida | Cuidado |
|---|---|---|
| Vercel | **Instant Rollback** no painel ou `vercel rollback [<id ou url>]`; `vercel rollback status` mostra o andamento | Volta o build anterior sem aplicar variáveis de ambiente mudadas depois. No plano Hobby, só o deploy imediatamente anterior |
| Netlify | **Publish deploy** num deploy anterior que deu certo; é imediato e não faz build | Com publicação automática, o próximo deploy do Git sobrescreve. Faça o revert ou use **Lock** |
| Hostinger com Git | Reverter o commit e deixar publicar, ou **Redeploy** depois do revert; **All deployments** mostra o commit de cada deploy | Confira no histórico qual commit estava no ar antes |
| Hostinger com CLI | `hostinger up <pasta da versão anterior> --domain <domínio>` | Ter o build anterior guardado ou gerar de novo a partir da tag anterior |
| Docker Compose | Voltar a etiqueta anotada e `docker compose up -d` | Só funciona com etiqueta por versão; `latest` não tem volta |
| Kubernetes | `kubectl rollout undo deployment/<nome>` (ou `--to-revision=<n>`) | Volta o deployment, não o banco nem o ConfigMap mudado à parte |
| Servidor com Git e systemd | `git checkout <tag anterior>`, instalar, build, `sudo systemctl restart <serviço>` | Dependências também voltam: reinstale com o lockfile da tag |
| SFTP ou FTP | Enviar a cópia da pasta guardada antes do deploy | Sem cópia guardada, gere a partir da tag anterior |
| Esteira (GitHub Actions) | PR com `git revert <commit>`; a esteira publica | Mais lento: espera CI. Se a plataforma tem volta própria, use primeiro e faça o revert depois |

## Desfazer no Git sem apagar nada
`git revert` cria um commit novo que desfaz o efeito de um commit antigo. O histórico fica inteiro, e qualquer pessoa vê o que entrou e o que saiu.

```
git revert <commit>              # um commit
git revert -m 1 <commit do merge> # um merge de PR: -m 1 mantém o lado da main
git revert <mais antigo>^..<mais novo>  # uma sequência
```
- O `revert` pede a árvore de trabalho limpa.
- Faça numa branch e abra PR, como qualquer mudança.
- Para trazer a mudança de volta depois de corrigida, abra um PR novo com a correção. Reverter o revert também funciona, mas confunde quem lê o histórico.

`git reset` e `git push --force` reescrevem o histórico compartilhado e apagam o rastro do que aconteceu. Não fazem parte desta skill; se alguém pedir, chame o Tech Lead.

## Fontes
- [git revert](https://git-scm.com/docs/git-revert)
- [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback), [vercel rollback](https://vercel.com/docs/cli/rollback)
- [Netlify, rollbacks e locked deploys](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)
- [Hostinger, deploy pelo Git](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/), [Hostinger API CLI](https://github.com/hostinger/api-cli)
- [kubectl rollout undo](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_undo/)

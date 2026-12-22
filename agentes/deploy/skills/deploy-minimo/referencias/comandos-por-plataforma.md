# Comandos por plataforma

Os comandos mínimos de ida e de volta em cada lugar. Copie para o plano trocando o que está entre `< >`. Se o projeto tem documentação própria de deploy, ela vale mais que esta tabela. Confira sempre a ajuda da ferramenta (`--help`) na versão instalada.

## Hostinger (hospedagem web ou cloud)
| Momento | Comando ou ação |
|---|---|
| Ensaio | `hostinger up <pasta> --domain <domínio> --dry-run` mostra o plano em JSON e não muda nada |
| Ida | `hostinger up <pasta> --domain <domínio> --format json` |
| Ida pelo Git | Repositório conectado no painel: o merge na branch de deploy publica; **Redeploy** publica de novo à mão |
| Volta | Publicar de novo a pasta ou o build da versão anterior; no deploy pelo Git, reverter o commit e deixar publicar. O histórico em **All deployments** mostra branch, commit e data de cada deploy |

A CLI guarda o vínculo da pasta em `.hostinger/` e, dentro de um repositório Git, coloca essa pasta no `.gitignore`, porque ela aponta a conta. Em esteira, passe `--domain`.

## Vercel
| Momento | Comando ou ação |
|---|---|
| Ensaio | `vercel` (sem `--prod`) gera um deploy de prévia com endereço próprio |
| Ida | `vercel --prod` |
| Volta | `vercel rollback [<id ou url do deploy>]` ou **Instant Rollback** no painel |

Atenção na volta: a Vercel volta para o build anterior e não aplica variáveis de ambiente mudadas depois dele. No plano Hobby só dá para voltar ao deploy de produção imediatamente anterior.

## Netlify
| Momento | Comando ou ação |
|---|---|
| Ensaio | `netlify deploy` publica um rascunho com endereço próprio |
| Ida | `netlify deploy --prod` |
| Volta | Na página de um deploy anterior que deu certo, **Publish deploy**. Não gera build novo |

Atenção na volta: com publicação automática ligada, o próximo deploy disparado pelo Git sobrescreve a volta. Corrija também no Git (revert) ou trave a publicação (**Lock**).

## Servidor próprio (VPS) com Docker Compose
| Momento | Comando ou ação |
|---|---|
| Antes | Anotar a etiqueta da imagem que está no ar: `docker compose images` |
| Ensaio | `docker compose config` confere o arquivo sem subir nada |
| Ida | `docker compose pull` e `docker compose up -d`, com a etiqueta da versão nova no arquivo ou numa variável |
| Volta | Voltar a etiqueta anotada e rodar `docker compose up -d` |

Use etiqueta com a versão (`app:1.4.0`). Com `latest` não existe "versão anterior" para voltar.

## Servidor próprio sem contêiner (Node ou Python com systemd)
| Momento | Comando ou ação |
|---|---|
| Antes | Anotar a versão no ar: `git describe --tags` na pasta do app |
| Ida | `git fetch --tags`, `git checkout <tag nova>`, instalar dependências com o gerenciador da ficha, build se houver, `sudo systemctl restart <serviço>` |
| Volta | `git checkout <tag anterior>`, instalar, build, `sudo systemctl restart <serviço>` |

## Site estático por SFTP ou FTP
| Momento | Comando ou ação |
|---|---|
| Antes | Baixar uma cópia da pasta pública atual |
| Ida | Enviar a pasta gerada pelo build (ou os arquivos do site) |
| Volta | Enviar de volta a cópia guardada |

Prefira SFTP. FTP sem criptografia manda a senha aberta pela rede.

## Esteira que já publica (GitHub Actions e parecidas)
| Momento | Comando ou ação |
|---|---|
| Ida | O gatilho da esteira: merge na branch, tag ou execução manual |
| Volta | `git revert <commit>` num PR, e a esteira publica a versão revertida |

## Fontes
- [Hostinger API CLI](https://github.com/hostinger/api-cli) e [deploy pelo Git na Hostinger](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)
- [vercel deploy](https://vercel.com/docs/cli/deploy), [vercel rollback](https://vercel.com/docs/cli/rollback), [Instant Rollback](https://vercel.com/docs/instant-rollback)
- [netlify deploy](https://cli.netlify.com/commands/deploy/), [gerenciar deploys e rollbacks na Netlify](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)
- [docker compose up](https://docs.docker.com/reference/cli/docker/compose/up/)
- [git revert](https://git-scm.com/docs/git-revert)

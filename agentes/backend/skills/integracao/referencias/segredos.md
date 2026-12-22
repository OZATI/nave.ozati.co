# Onde a chave mora

A chave de acesso é como a senha do banco da empresa: quem tem a chave age em nome da empresa. Por isso ela nunca entra no código, no chat, num print ou na documentação.

## Nome da variável
- Prefixo do serviço e o papel: `FRETE_API_KEY`, `FRETE_API_URL`, `FRETE_WEBHOOK_SECRET`.
- A URL do serviço também vai em variável: muda entre teste e produção.
- O código só conhece o nome. Faltou a variável, o sistema para na partida com uma mensagem clara ("falta FRETE_API_KEY"), sem mostrar valor nenhum.

## Arquivos no repositório
| Arquivo | Vai para o Git? | Conteúdo |
|---|---|---|
| `.env.example` | Sim | Os nomes, com valores de mentira (`FRETE_API_KEY=coloque-a-chave-de-teste-aqui`) |
| `.env` | Não, nunca | Os valores de verdade, só no computador de quem desenvolve |
| `.gitignore` | Sim | Tem a linha `.env` |

O `.gitignore` não tira do Git um arquivo que já foi rastreado antes (está na documentação do `gitignore`). Se o `.env` já entrou num commit, a chave vazou: siga "Se a chave vazou".

## Onde a chave fica em cada ambiente
| Ambiente | Onde | Quem coloca |
|---|---|---|
| Computador de quem desenvolve | `.env` local, chave do **modo de teste** | A pessoa, ou o agente com a chave de teste que a pessoa passou por canal seguro |
| CI (GitHub Actions) | *Secrets* do repositório ou do ambiente, lidos como `secrets.NOME` | Quem administra o repositório (ver skill `github-estrutura`) |
| Hospedagem (produção) | Painel de variáveis de ambiente da hospedagem, ou cofre da empresa | Deploy, com ok de uma pessoa |

O OWASP lembra que variável de ambiente pode vazar por listagem de processo, *dump* ou log. Se a empresa já tem um cofre (gerenciador de segredos), prefira o cofre em produção; o código continua lendo pelo nome.

## Menor permissão
- No painel do serviço, crie a chave só com as permissões que as operações do passo 1 pedem (ex.: "ler cotação", sem "estornar").
- Uma chave por ambiente; chave de produção nunca no computador de desenvolvimento.
- Anote no PR **onde** a chave foi criada e com quais permissões, nunca o valor.

## Se a chave vazou
Vale para commit, PR, issue, chat, print, log ou arquivo compartilhado.
1. Avisar a pessoa responsável na hora.
2. Trocar (revogar e gerar nova) a chave no painel do serviço. Este é o passo que resolve.
3. Atualizar a chave nova onde ela mora (cofre, hospedagem, *secrets* do CI).
4. Tirar o valor do código e do histórico só depois de trocar; limpar histórico do Git é tarefa do Tech Lead.
5. Olhar no painel do serviço se houve uso estranho no período.

O GitHub tem *secret scanning* e proteção no *push* que acusam alguns formatos de chave; ligue no repositório (skill `github-estrutura`). O script desta skill é só uma conferência local antes do PR.

## Fontes
- [The Twelve-Factor App, Config](https://12factor.net/config)
- [OWASP, Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [git, gitignore](https://git-scm.com/docs/gitignore)
- [GitHub, Using secrets in GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions)
- [GitHub, About secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning)

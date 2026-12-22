---
name: integracao
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Liga o sistema a um serviço de fora (pagamento, frete, e-mail, nota fiscal, mapa, IA) com a chave de acesso sempre em variável de ambiente ou cofre, nunca no código, e com o sistema aguentando quando o serviço falha. Use quando aparecer uma integração nova, quando trocar de fornecedor, quando o serviço externo mandar avisos (webhook) ou quando uma chave aparecer escrita no código.
---

# Integração com serviço externo · skill do Backend

Integrar é fazer o nosso sistema conversar com o sistema de outra empresa: cobrar um cartão, calcular um frete, mandar um e-mail. A palavra que guia esta skill é **chave fora do código**: a chave de acesso mora em variável de ambiente ou cofre, e o resto da integração é escrito supondo que o outro lado vai falhar um dia.

## Quando usar
- Ligar um serviço novo por API (pagamento, frete, e-mail, SMS, nota fiscal, mapa, modelo de IA).
- Receber avisos do serviço (webhook): pagamento aprovado, entrega feita.
- Trocar de fornecedor ou de versão da API dele.
- Achou chave, token ou senha escrita no código: é esta skill, começando pelo passo 2.

Não é esta skill: criar uma rota nossa (skill `api`), mudar tabela para guardar o retorno (skill `migracao`), escolher fornecedor por preço (decisão da pessoa, com o Tech Lead).

## Regras
- A chave vai sempre em variável de ambiente ou cofre. No código, só o **nome** da variável.
- O repositório tem `.env.example` com os nomes e valores de mentira; o `.env` de verdade está no `.gitignore`.
- Chave que um dia foi parar no código, num commit, no chat ou num print: trocar a chave no painel do serviço. Apagar o arquivo não basta.
- Uma chave por ambiente (teste e produção) e com a menor permissão que o painel do serviço permite.
- Começar no modo de teste ou *sandbox* do serviço. Chamada que gasta dinheiro ou fala com cliente real só com ok de uma pessoa.
- Toda chamada para fora tem tempo limite. Nova tentativa só quando repetir é seguro (ver [resiliencia.md](referencias/resiliencia.md)).
- Resposta do serviço é tratada como entrada de usuário: validar antes de usar.
- Webhook só é aceito com a assinatura conferida e é processado uma vez só, mesmo que chegue repetido.
- Log sem chave, sem token e sem dado pessoal; dado pessoal enviado ao serviço só o necessário (LGPD, art. 6º, III).
- Ler a documentação oficial do serviço, na versão que vamos usar. Não programar de memória.

## Passo a passo
1. **Fechar o pedido.** Qual serviço, quais operações (ex.: "cotar frete" e "gerar etiqueta"), em que momento do sistema, o que acontece se o serviço estiver fora do ar. Abrir a documentação oficial e anotar a versão da API, o modo de teste e os limites.
   **Pronto quando:** a lista de operações, o comportamento com o serviço fora e o link da documentação estão na tarefa.
2. **Guardar a chave.** Seguir [segredos.md](referencias/segredos.md): nome da variável, `.env.example`, `.gitignore`, onde a chave fica em cada ambiente. Rodar `python3 scripts/procurar-segredos.py <pasta do projeto>`.
   **Pronto quando:** o código lê a chave pelo nome da variável, o `.env.example` tem o nome, o script devolve "0 suspeita(s)" ou cada suspeita foi explicada, e a chave de produção está com a pessoa responsável (não com o agente).
3. **Isolar o serviço.** Um módulo só fala com o serviço; o resto do sistema chama esse módulo. Assim dá para testar sem o serviço e trocar de fornecedor depois.
   **Pronto quando:** nenhum outro arquivo importa o SDK ou chama a URL do serviço direto.
4. **Testar o caminho feliz.** Teste automático com o serviço simulado no limite do módulo, e uma chamada real no modo de teste do serviço.
   **Pronto quando:** o teste automático passa e a chamada real de teste voltou com a resposta esperada; a saída está guardada, sem a chave.
5. **Testar as falhas.** Uma por vez, com teste: tempo esgotado, erro 5xx, limite de chamadas (429), resposta em formato inesperado, chave inválida. Para cada uma, o sistema faz o que o passo 1 combinou.
   **Pronto quando:** cada falha da lista tem um teste que passa e nenhuma derruba a tela nem perde o pedido do usuário.
6. **Webhook, se houver.** Conferir a assinatura com o segredo do webhook (também em variável de ambiente), responder rápido e processar uma vez só. Detalhes em [resiliencia.md](referencias/resiliencia.md).
   **Pronto quando:** há teste para assinatura inválida (recusa), evento repetido (processa uma vez) e evento fora de ordem.
7. **Abrir o PR.** Seguir a skill compartilhada [github-estrutura](../../../../skills/github-estrutura/SKILL.md). Listar as variáveis novas para o Deploy cadastrar.
   **Pronto quando:** o PR tem a lista de variáveis (só nomes), a saída dos testes e o que não foi testado contra o serviço real.

## Entrega
```markdown
**Serviço:** <nome> · API <versão> · documentação: <link>
**Operações:** <lista>
**Variáveis novas (só nomes):** FRETE_API_URL, FRETE_API_KEY, FRETE_WEBHOOK_SECRET
**Se o serviço cair:** <o que o usuário vê e o que o sistema faz>
**Testes:** <comando> → <saída real> · chamada no modo de teste: <ok ou não feita>
**Conferência de segredos:** procurar-segredos.py → <resultado>
**O que não conferi:** <ex.: produção, limite real de chamadas, webhook em produção>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/segredos.md](referencias/segredos.md) | No passo 2, para guardar a chave em cada ambiente e o que fazer se ela vazou |
| [referencias/resiliencia.md](referencias/resiliencia.md) | Nos passos 5 e 6: tempo limite, nova tentativa, idempotência e webhook |
| [referencias/python.md](referencias/python.md) | Projeto em Python: ler variável de ambiente e simular o serviço no teste |
| [referencias/node.md](referencias/node.md) | Projeto em Node: ler variável de ambiente e simular o serviço no teste |
| [scripts/procurar-segredos.py](scripts/procurar-segredos.py) | No passo 2 e antes do PR, para achar chave escrita no código |
| [exemplos/frete.md](exemplos/frete.md) | Para ver uma integração de frete do pedido à entrega |

## Fora do escopo
- Contratar o serviço, aceitar termos e criar a conta: é da pessoa.
- Configurar o cofre ou os *secrets* da hospedagem: Deploy (ou CI/CD), com a skill `github-estrutura` para o GitHub.
- Revisão de segurança aprofundada de pagamento: Tech Lead e Segurança.
- Driblar limite de chamadas ou termos de uso do serviço.

## Fontes
Conferidas em 12/12/2026.
- [The Twelve-Factor App, Config](https://12factor.net/config): configuração e credenciais fora do código, em variáveis de ambiente.
- [OWASP, Secrets Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html): troca de chave, menor permissão, nada de segredo em log.
- [GitHub, secret scanning](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning) e [secrets no GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions).
- [git, gitignore](https://git-scm.com/docs/gitignore): arquivo já rastreado não é afetado pelo `.gitignore`.
- [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110), seção 9.2.2 (métodos idempotentes) e [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585) (429).
- [Stripe, Idempotent requests](https://docs.stripe.com/api/idempotent_requests) e [Stripe, Webhooks](https://docs.stripe.com/webhooks): exemplo oficial de chave de idempotência, assinatura e eventos repetidos.
- [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/), API10 (consumo inseguro de APIs).
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 6º, III.
- Livro do Backend: *Release It!* (Nygard), padrões de estabilidade como tempo limite e disjuntor.
- Segredos mascarados e em variável de ambiente também aparecem na skill [diagnosing-bugs](https://github.com/mattpocock/skills/tree/main/skills/engineering/diagnosing-bugs) de Matt Pocock (MIT).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: chave sempre fora do código, módulo isolado, falhas testadas uma a uma, webhook com assinatura, script que procura segredo no código, exemplo fictício |

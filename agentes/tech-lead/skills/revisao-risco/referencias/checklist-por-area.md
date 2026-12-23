# Checklist por área de risco

Perguntas para o passo 3. Responda só as da área que apareceu no mapa. Entre parênteses, a categoria do [OWASP Top 10:2025](https://top10.owasp.org/2025) mais ligada.

## Login, permissão e sessão (A01 Broken Access Control, A07 Authentication Failures)
- A checagem de permissão acontece no servidor, e não só escondendo o botão na tela?
- O padrão é negar: rota nova sem regra fica fechada?
- Dá para ver ou mudar o dado de outra pessoa trocando um número na URL ou no pedido?
- Senha é guardada com algoritmo próprio para senha (bcrypt, scrypt, Argon2), nunca MD5 ou SHA-1 puro?
- Ao sair, trocar senha ou perder acesso, a sessão antiga deixa de valer?
- Ação sensível (trocar e-mail, apagar conta) pede a senha de novo?

## Pagamento e dinheiro (A06 Insecure Design)
- O preço vem do servidor, e não do que o navegador mandou?
- Se o mesmo pedido chegar duas vezes (clique duplo, nova tentativa), cobra uma vez só?
- O aviso do serviço de pagamento (webhook) tem a assinatura conferida?
- Valores em dinheiro usam tipo decimal, e não número com vírgula flutuante?
- Estorno, cancelamento e falha no meio do caminho deixam o pedido num estado claro?

## Dados pessoais e banco (A05 Injection, A04 Cryptographic Failures)
- Consulta ao banco usa parâmetros, e não texto montado com o valor do usuário?
- Dado pessoal novo tem finalidade clara e só o necessário é guardado (LGPD)?
- Dado pessoal aparece em log, mensagem de erro ou URL? Não deveria.
- Migração: dá para voltar? Apaga ou muda coluna com dado? Roda em tabela grande travando o sistema?
- Cópia de segurança cobre as tabelas novas?

## Segredos e configuração (A02 Security Misconfiguration)
- Tem chave, senha ou token escrito no código, no teste ou no exemplo? Deve vir de variável de ambiente ou cofre.
- Algum modo de desenvolvimento (debug, CORS aberto, checagem de certificado desligada) foi para a configuração de produção?
- Mensagem de erro mostra detalhes internos para quem usa?

## Dependências e esteira (A03 Software Supply Chain Failures, A08 Software or Data Integrity Failures)
- A dependência nova é mantida, tem licença compatível e versão fixada no arquivo de trava?
- A checagem de dependências da plataforma (por exemplo, Dependabot) acusa algo?
- Mudança na esteira dá acesso a segredo para código de fora (PR de fork)?

## Erros e registro (A09 Security Logging and Alerting Failures, A10 Mishandling of Exceptional Conditions)
- Falha no meio da operação deixa o sistema aberto ou com dado pela metade?
- Erro é tratado ou só engolido em silêncio?
- Ação sensível (login, pagamento, apagar) fica registrada para auditoria, sem dado sensível no registro?

## Desempenho e concorrência
- Laço que faz uma consulta ao banco por item (N+1)?
- Duas pessoas fazendo a mesma coisa ao mesmo tempo geram dado dobrado? Há transação ou trava?
- Tarefa agendada, fila ou cache: o que acontece se rodar duas vezes ou parar no meio?
- A mudança roda para todos os usuários de uma vez? Existe jeito de desligar sem novo deploy?

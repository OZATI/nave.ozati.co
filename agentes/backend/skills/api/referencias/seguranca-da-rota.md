# O que toda rota precisa barrar

Lista curta para o passo 5. Os itens seguem o [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/); cada um vira pelo menos um teste quando se aplica à rota.

| Risco (código OWASP) | O que conferir | Teste que prova |
|---|---|---|
| Acesso ao registro de outra pessoa (API1) | A rota busca o registro **e** confere se pertence a quem chama | Pessoa B pede o registro da pessoa A e recebe 404 (ou 403, se o projeto usa) |
| Autenticação quebrada (API2) | A rota usa o mecanismo de login do projeto, nunca um próprio | Sem token: 401. Token vencido ou inválido: 401 |
| Campo que não devia sair ou entrar (API3) | A saída lista campos permitidos; a entrada ignora ou recusa campos que a pessoa não pode mudar (ex.: `papel`, `preco`) | Enviar `"papel": "admin"` no corpo não muda o papel |
| Consumo sem limite (API4) | Paginação com tamanho máximo; limite de tamanho do corpo; limite de chamadas se o projeto tem | Pedir 100 mil itens devolve no máximo o teto da página |
| Função de outro papel (API5) | Rota de administração confere o papel, não só o login | Pessoa comum chama a rota de admin e recebe 403 |
| Fluxo sensível sem freio (API6) | Ações como cupom, cadastro ou reserva aguentam ser chamadas em massa? | Combinar com o Tech Lead; anotar no PR se ficou sem freio |
| Endereço vindo de quem chama (API7) | A rota não busca uma URL que veio na entrada; se precisar, só de uma lista fixa | URL interna na entrada é recusada |
| Configuração frouxa (API8) | Erro 500 sem pilha de chamadas; CORS como o projeto define | Forçar erro e ver que a resposta não mostra caminho, SQL ou versão |
| Rota esquecida (API9) | A rota nova aparece na especificação; a velha que saiu, sai da especificação | Conferir o documento de rotas no PR |
| Confiar no serviço de fora (API10) | Resposta de serviço externo é validada como entrada de usuário | Ver a skill `integracao` |

## Dado pessoal
- Devolver só o que a tela usa. CPF, telefone e endereço completos só quando a função precisa, e de preferência mascarados.
- Log com identificador do registro, nunca o dado pessoal em si.
- Base: LGPD, art. 6º, III, tratamento limitado ao mínimo necessário para a finalidade.

## Quando chamar outro astronauta
Pagamento, login, permissão nova ou dado sensível: peça revisão do Tech Lead (e do astronauta de Segurança, se o time tiver) antes do merge.

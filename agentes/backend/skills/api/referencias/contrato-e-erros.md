# Contrato e erros

O contrato é a promessa da rota para quem a chama. Escreva antes do código e cole no PR.

## Modelo do contrato
```markdown
| Item | Valor |
|---|---|
| Método e caminho | POST /reservas/{id}/cancelamento |
| Quem pode chamar | dono da reserva ou papel "atendimento" |
| Entrada | corpo JSON: { "motivo": texto, 1 a 500 caracteres } |
| Sucesso | 200 com a reserva atualizada (campos: id, status, cancelada_em) |
| Erros | uma linha por erro, na tabela abaixo |
| Idempotente? | sim: cancelar duas vezes devolve o mesmo resultado |
| Quebra quem já usa? | não |
```

| Situação | Código | Corpo |
|---|---|---|
| Corpo fora do formato | 400 ou 422 (o que o projeto já usa) | erro com o campo e o motivo |
| Sem login | 401 | erro sem detalhe interno |
| Logado, sem permissão | 403 | erro sem detalhe interno |
| Registro não existe ou é de outra pessoa | 404 | mesmo corpo nos dois casos |
| Estado não permite (ex.: já embarcou) | 409 | erro com código que a tela traduz |

## Códigos HTTP mais usados
Definições na [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110), exceto o 429.

| Código | Quando | Seção |
|---|---|---|
| 200 OK | Deu certo e há corpo | 15.3.1 |
| 201 Created | Criou um registro; devolver onde ele está | 15.3.2 |
| 204 No Content | Deu certo e não há corpo | 15.3.5 |
| 400 Bad Request | Pedido malformado | 15.5.1 |
| 401 Unauthorized | Falta autenticação ou ela é inválida | 15.5.2 |
| 403 Forbidden | Autenticado, mas sem permissão | 15.5.4 |
| 404 Not Found | Não existe, ou não se quer revelar que existe | 15.5.5 |
| 409 Conflict | Conflita com o estado atual do registro | 15.5.10 |
| 415 Unsupported Media Type | Formato do corpo não aceito | 15.5.16 |
| 422 Unprocessable Content | Formato certo, conteúdo inválido | 15.5.21 |
| 429 Too Many Requests | Passou do limite de chamadas | [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585), seção 4 |
| 500 Internal Server Error | Falha do servidor; nunca devolver o erro interno | 15.6.1 |

## Formato do erro
Se o projeto já tem um formato de erro, use o dele. Sem formato, use o da [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) (`application/problem+json`), com os campos `type`, `title`, `status`, `detail` e `instance`, mais campos próprios quando precisar:

```json
{
  "type": "https://exemplo.example/erros/reserva-ja-embarcada",
  "title": "Reserva não pode ser cancelada",
  "status": 409,
  "detail": "A reserva já teve embarque registrado.",
  "codigo": "reserva_ja_embarcada"
}
```

A tela traduz pelo `codigo`, não pelo texto (ver a skill compartilhada `traducao-pt-en`).

## Métodos e repetição
Pela RFC 9110, seção 9.2.2, `PUT`, `DELETE` e os métodos seguros (`GET`, `HEAD`) são idempotentes: repetir tem o mesmo efeito que fazer uma vez. `POST` não é. Se um `POST` pode chegar duas vezes (clique duplo, nova tentativa do aplicativo), anote no contrato como a rota evita o efeito duplo (ex.: chave de idempotência enviada por quem chama, ou checar o estado antes de agir).

## Mudança que quebra
Quebra quem já usa: tirar ou renomear campo, mudar tipo, tornar obrigatório o que era opcional, mudar o significado de um código. Não quebra: campo novo opcional, rota nova. Para quebrar, combine com o Tech Lead uma das saídas: rota nova ao lado da velha, versão no caminho, ou período de aviso.

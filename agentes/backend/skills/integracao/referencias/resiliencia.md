# Quando o outro lado falha

Todo serviço externo cai, fica lento ou responde diferente um dia. O sistema precisa continuar de pé e o pedido do usuário não pode se perder nem ser feito duas vezes.

## Tempo limite
- Toda chamada tem tempo limite explícito. Muitas bibliotecas HTTP esperam para sempre se ninguém configurar.
- O valor sai do que a tela aguenta esperar e do que a documentação do serviço diz; anote no PR de onde veio.

## Nova tentativa
| Situação | Tentar de novo? |
|---|---|
| Tempo esgotado ou conexão caiu, em `GET`, `PUT` ou `DELETE` | Sim: a RFC 9110 (seção 9.2.2) define esses métodos como idempotentes |
| Mesma coisa em `POST` (cobrar, criar) | Só com chave de idempotência aceita pelo serviço; sem ela, não |
| 429 (muitas chamadas) | Sim, esperando; se vier o cabeçalho `Retry-After`, respeitar |
| 5xx | Sim, poucas vezes, com espera crescente entre elas |
| 4xx (menos 429) | Não: o pedido está errado; corrigir |

Espera crescente: cada tentativa espera mais que a anterior, com um teto e um número máximo de tentativas. Esgotou, o sistema faz o que foi combinado no passo 1 (mensagem ao usuário, fila para tentar depois, alerta).

## Chave de idempotência
Alguns serviços aceitam um identificador único por operação; repetir a chamada com o mesmo identificador não repete o efeito. Exemplo oficial da Stripe: o cabeçalho `Idempotency-Key` nos `POST`, com valor aleatório (a Stripe sugere UUID v4) e sem dado pessoal. Cada serviço tem regras próprias de validade e de como compara a repetição: leia a documentação dele.

## Webhook (o serviço chama a gente)
1. **Conferir a assinatura** com o segredo do webhook, que também mora em variável de ambiente. Assinatura errada: recusar. A Stripe, por exemplo, exige o corpo bruto da requisição para conferir; framework que mexe no corpo antes quebra a conferência.
2. **Responder rápido** com 2xx e deixar o trabalho pesado para depois (fila). Serviços repetem a entrega quando não recebem resposta a tempo.
3. **Processar uma vez só:** guardar o identificador de cada evento processado e ignorar o repetido. A Stripe avisa que o mesmo evento pode chegar mais de uma vez.
4. **Não depender da ordem:** eventos podem chegar fora de ordem. Na dúvida, buscar o estado atual do objeto na API do serviço.
5. Rota de webhook pode precisar ficar fora da proteção CSRF do framework; só ela, e só porque a assinatura já protege.

## Validar a resposta
- Conferir formato e campos antes de gravar ou mostrar (OWASP API10, consumo inseguro de APIs).
- Campo inesperado ou faltando: registrar no log (sem dado pessoal) e seguir o comportamento de falha combinado.
- Não seguir redirecionamento para outro domínio sem conferir.

## Testes que esta página pede
Tempo esgotado · 5xx com nova tentativa e desistência · 429 · resposta malformada · chave inválida (401 ou 403 do serviço) · webhook com assinatura errada · webhook repetido · webhook fora de ordem.

## Fontes
- [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110), seção 9.2.2.
- [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585), seção 4 (429 e `Retry-After`).
- [Stripe, Idempotent requests](https://docs.stripe.com/api/idempotent_requests).
- [Stripe, Webhooks](https://docs.stripe.com/webhooks): assinatura, resposta 2xx rápida, eventos repetidos e fora de ordem, CSRF.
- [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/).
- *Release It!*, Michael T. Nygard: tempo limite, disjuntor e outros padrões de estabilidade.

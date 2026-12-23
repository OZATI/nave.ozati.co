# Exemplo: rota de cancelar reserva

> **Exemplo fictício.** A empresa, as pessoas, as rotas e a saída de teste abaixo foram inventadas para mostrar a forma. Não vieram de um projeto real.

## Pedido
"No app da Pousada Exemplo, o hóspede precisa cancelar a própria reserva pelo celular. Atendimento também pode cancelar."

## Passo 1, o que existe
- Stack: FastAPI, testes com pytest; comando `pytest` (do `Makefile`). Rodou na branch: tudo verde.
- Rota modelo: `POST /reservas/{id}/check-in`, com testes em `tests/test_reservas.py`.

## Passo 2, contrato
| Item | Valor |
|---|---|
| Método e caminho | POST /reservas/{id}/cancelamento |
| Quem pode chamar | dono da reserva ou papel "atendimento" |
| Entrada | `{ "motivo": texto de 1 a 500 caracteres }` |
| Sucesso | 200 com `id`, `status` ("cancelada") e `cancelada_em` |
| Idempotente? | sim: cancelar de novo devolve 200 com o mesmo `cancelada_em` |
| Quebra quem já usa? | não, rota nova |

| Situação | Código |
|---|---|
| `motivo` vazio ou longo demais | 422 (o projeto já usa 422) |
| Sem login | 401 |
| Reserva não existe ou é de outro hóspede | 404 |
| Hóspede já fez check-in | 409, `codigo: reserva_com_checkin` |

## Passos 3 a 5, ordem dos testes
1. `test_hospede_cancela_a_propria_reserva` (vermelho, depois verde)
2. `test_cancelar_duas_vezes_devolve_o_mesmo_resultado`
3. `test_motivo_vazio_devolve_422`
4. `test_sem_login_devolve_401`
5. `test_reserva_de_outro_hospede_devolve_404`
6. `test_atendimento_cancela_reserva_de_hospede`
7. `test_reserva_com_checkin_devolve_409`

## Entrega
**Rota:** POST /reservas/{id}/cancelamento  ·  **Quem pode chamar:** dono da reserva ou atendimento
**Contrato:** tabelas acima.
**Testes:** `pytest` → "48 passed" (saída fictícia; na entrega real, colar a saída de verdade).
**Quebra quem já usa?** não.
**O que não testei:** envio do e-mail de confirmação de cancelamento (fica para a skill `integracao`); comportamento com duas chamadas ao mesmo tempo.

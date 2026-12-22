# Exemplo: bateria de um PR com uma falha real e uma instável

> **Exemplo fictício.** Projeto, testes, números e hashes foram inventados para mostrar a forma. A tabela abaixo foi montada à mão, no formato que o script `resumir-junit.py` imprime.

## Passo 1, comandos
- Unidade e integração: `pytest` (workflow `.github/workflows/ci.yml`, passo "Testes").
- Ponta a ponta: `npx playwright test` (mesmo workflow, passo "E2E").

## Passos 3 e 4, rodada e resumo
```
$ pytest --junit-xml=relatorio-pytest.xml
$ PLAYWRIGHT_JUNIT_OUTPUT_NAME=relatorio-e2e.xml npx playwright test --reporter=junit
$ python3 scripts/resumir-junit.py relatorio-pytest.xml relatorio-e2e.xml
```

## Entrega
**Bateria:** loja-exemplo · branch `cupom-de-desconto` · commit `abc1234`
**Decisão:** REPROVADO

| Comando | Passou | Falhou | Erro | Pulado | Total | Código de saída |
|---|---|---|---|---|---|---|
| pytest | 118 | 1 | 0 | 2 | 121 | 1 |
| playwright | 11 | 1 | 0 | 0 | 12 | 1 |

**Falhas:**
- `tests/test_cupom.py::test_cupom_vencido_nao_aplica` · falha real · falhou nas duas rodadas, "esperado 100.00, obtido 90.00" · relato aberto pela skill `relato-bug`.
- `e2e/carrinho.spec.ts › mostra total` · instável · falhou na primeira rodada e passou na segunda sem mudança · pendência para quem mantém o teste.

**Pulados:** 2 no pytest, motivo na saída: "precisa de serviço de frete".
**O que não rodei:** nada ficou de fora.
**Saída completa:** anexos `relatorio-pytest.xml` e `relatorio-e2e.xml`.

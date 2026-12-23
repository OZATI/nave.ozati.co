# Exemplo: relatório mensal

> **Caso fictício.** Serviço, datas e todos os números são inventados para mostrar a forma e a conta. Não são referência de desempenho.

```
Métricas de entrega: api-loja-modelo, 2026-05-01 a 2026-05-31
Definições: iguais às de abril (deploy = workflow deploy.yml com sucesso na main;
falha = rollback ou PR "hotfix" em até 24 h; retrabalho = deploy de issue "incidente")
```

## Tabela de deploys (resumo)
| data | versão | tempo até produção (mediana) | falhou? | recuperou em | retrabalho? | fonte |
|---|---|---|---|---|---|---|
| 05-04 | 3.2.0 | 2 dias | não | | não | gh run list |
| 05-11 | 3.3.0 | 3 dias | sim | 40 min | não | gh run list, rollback |
| 05-11 | 3.3.1 | 4 h | não | | sim | gh run list, issue de incidente |
| 05-19 | 3.4.0 | 2 dias | não | | não | gh run list |
| 05-27 | 3.5.0 | 1 dia | não | | não | gh run list |

## Resultado
| Métrica | Maio | Abril | Tendência | Conta |
|---|---|---|---|---|
| Frequência de deploy | 5 | 3 | melhorou | 5 deploys no mês |
| Tempo até produção | 2 dias | 4 dias | melhorou | mediana dos 5 deploys |
| Recuperação de deploy com falha | 40 min | sem falha | sem comparação | 1 caso |
| Taxa de falha de mudança | 20% | 0% | piorou | 1 ÷ 5 |
| Taxa de retrabalho | 20% | 0% | piorou | 1 ÷ 5 |

**Leitura:** com 5 deploys, um caso muda muito a porcentagem. A falha de 05-11 veio de um PR grande (mais de 40 arquivos).

**Melhoria escolhida:** PRs com um assunto só, quebrando os grandes. Responsável: Tech Lead (definido pela gestora).

**O que não conferi:** um deploy manual feito pelo painel em 05-15 não aparece na esteira; não entrou na conta.

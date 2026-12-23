# Definições e fórmulas

Base nas definições do DORA (dora.dev). Os nomes em inglês ficam entre parênteses para achar nas fontes.

## Vazão (throughput)
| Métrica | Definição do DORA | Fórmula sugerida |
|---|---|---|
| Frequência de deploy (*deployment frequency*) | Número de deploys num período, ou o tempo entre deploys | Contar deploys em produção no período; mostrar também por semana |
| Tempo de mudança até produção (*change lead time*) | Tempo de uma mudança desde o commit no controle de versão até o deploy em produção | Para cada commit que entrou num deploy: hora do deploy menos hora do commit. Usar a **mediana** |
| Tempo de recuperação de deploy com falha (*failed deployment recovery time*) | Tempo para recuperar de um deploy que falhou e exigiu ação imediata | Para cada deploy com falha: hora em que o serviço voltou menos hora do deploy. Mediana |

## Instabilidade (instability)
| Métrica | Definição do DORA | Fórmula sugerida |
|---|---|---|
| Taxa de falha de mudança (*change fail rate*) | Proporção de deploys que exigiram ação imediata depois de ir ao ar, em geral rollback ou correção urgente | Deploys com falha ÷ total de deploys |
| Taxa de retrabalho de deploy (*deployment rework rate*) | Proporção de deploys não planejados, feitos por causa de um incidente em produção | Deploys de correção não planejados ÷ total de deploys |

## Escrever para o projeto
Preencha e guarde no relatório. Mude só com acordo do time, e marque a mudança.

```
Deploy em produção: <ex.: execução com sucesso do workflow deploy.yml na main | publicação no painel da hospedagem>
Deploy com falha: <ex.: deploy seguido de rollback, ou de correção urgente marcada "hotfix", em até 24 h>
Deploy de retrabalho: <ex.: deploy cuja mudança vem de uma issue com etiqueta "incidente">
Recuperação: começa <na hora do deploy com falha> e termina <na conferência do rollback ou da correção>
Commit da mudança: <primeiro commit do PR | commit de merge>
```

## Por que a mudança de nome em 2023
O antigo "tempo médio de recuperação" (MTTR) misturava queda causada por mudança com queda por fator externo (por exemplo, o datacenter). O DORA trocou por "tempo de recuperação de deploy com falha", que conta só o que veio de uma mudança. Queda de fator externo entra em `incidente-e-postmortem`, não aqui.

## Por que mediana
Um deploy muito demorado distorce a média. A mediana mostra o caso típico; mostre também o maior valor para ninguém esquecer dele.

## Fontes
- [DORA, métricas de entrega de software](https://dora.dev/guides/dora-metrics/)
- [DORA, história das métricas](https://dora.dev/insights/dora-metrics-history/)

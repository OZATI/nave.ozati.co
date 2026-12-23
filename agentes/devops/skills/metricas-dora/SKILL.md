---
name: metricas-dora
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Mede como o time entrega software (com que frequência publica, quanto demora do código ao ar, quantas publicações dão problema e quanto tempo leva para recuperar), com dados reais e a conta à mostra, e compara com o próprio time no mês anterior. Use na revisão mensal do time, antes de mudar o processo de entrega, ou quando alguém perguntar "estamos entregando melhor ou pior?".
---

# Métricas DORA

O DORA é um programa de pesquisa (hoje no Google Cloud) que descobriu quais medidas de entrega de software andam junto com bons resultados para a empresa e para quem trabalha nela. A palavra que guia esta skill é **tendência**: o time se compara com ele mesmo ao longo do tempo, nunca com outro time.

## Quando usar
- Revisão mensal do time (premissa do DevOps: medir antes de mudar).
- Antes e depois de uma mudança no processo de entrega, para ver se ajudou.
- Quando a sensação é "estamos lentos" ou "tudo quebra" e falta dado.

## As métricas
O AGENTE.md fala nas 4 métricas clássicas. O DORA acrescentou uma quinta em 2024; esta skill mede as cinco quando há dado para isso, e as quatro clássicas no mínimo.

| Grupo | Métrica | Em uma frase |
|---|---|---|
| Vazão | Frequência de deploy | Quantas vezes o app foi publicado no período |
| Vazão | Tempo de mudança até produção | Do commit até estar no ar |
| Vazão | Tempo de recuperação de deploy com falha | De um deploy que quebrou até o serviço voltar |
| Instabilidade | Taxa de falha de mudança | Parte dos deploys que exigiu ação imediata (rollback, correção urgente) |
| Instabilidade | Taxa de retrabalho de deploy (a quinta) | Parte dos deploys não planejados, feitos para corrigir um problema em produção |

Definições e fórmulas em [definicoes.md](referencias/definicoes.md).

## Regras
- Medir uma aplicação ou serviço por vez. Juntar times ou sistemas diferentes num número só esconde o que importa.
- Escrever antes o que conta como deploy, falha e recuperação neste projeto, e manter a mesma definição entre meses.
- Mostrar a conta: período, fonte de cada dado, quantos eventos entraram.
- Usar as métricas para achar o que melhorar e celebrar o progresso. A meta é melhorar o processo; o número é o termômetro.
- Começar simples: conversa com o time e o DORA Quick Check valem mais que uma integração cara no primeiro mês.
- Dado que falta fica "sem dado", com o que faltou para medir.

## Passo a passo
1. **Escolher o serviço e o período.** Um serviço, um período fechado (ex.: o mês anterior).
   **Pronto quando:** serviço e datas de início e fim estão escritos.
2. **Escrever as definições.** O que é deploy em produção aqui, o que conta como falha, quando começa e termina a recuperação. Usar [definicoes.md](referencias/definicoes.md) como base.
   **Pronto quando:** as definições estão no relatório e o time concordou (ou são as mesmas do mês anterior).
3. **Juntar os dados.** Deploys, commits, rollbacks, incidentes e correções urgentes, das fontes em [coletar-dados.md](referencias/coletar-dados.md).
   **Pronto quando:** existe uma tabela de deploys do período com data, versão e marca de falha ou retrabalho, e a fonte de cada coluna.
4. **Calcular.** Aplicar as fórmulas, mostrando contas e medianas.
   **Pronto quando:** cada métrica tem valor e conta, ou "sem dado" com o motivo.
5. **Comparar com o próprio passado.** Mês anterior e, se houver, a média dos últimos meses.
   **Pronto quando:** cada métrica tem a seta (melhorou, piorou, igual) e o valor anterior ao lado.
6. **Achar uma melhoria.** Com o time, escolher uma mudança pequena para o próximo período. A mais comum: mudanças menores, que passam mais rápido e são mais fáceis de voltar. Ver [armadilhas.md](referencias/armadilhas.md) antes.
   **Pronto quando:** uma melhoria está escolhida, com responsável definido por uma pessoa.
7. **Entregar.** No formato abaixo, para a revisão do time.
   **Pronto quando:** o relatório foi enviado e a data da próxima medição está marcada.

## Entrega
```
Métricas de entrega: <serviço>, <período>
Definições: <link ou as 3 linhas> (iguais ao mês anterior: sim | não, o que mudou)
| Métrica | Este período | Anterior | Tendência | Conta |
|---|---|---|---|---|
Melhoria escolhida: <uma> | responsável: <pessoa>
O que não conferi: <ex.: deploys manuais fora da esteira não entraram>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/definicoes.md](referencias/definicoes.md) | Passos 2 e 4, para definições e fórmulas |
| [referencias/coletar-dados.md](referencias/coletar-dados.md) | Passo 3, para tirar os dados do Git, do GitHub e da hospedagem |
| [referencias/armadilhas.md](referencias/armadilhas.md) | Passo 6, antes de propor meta ou comparação |
| [exemplos/relatorio-ficticio.md](exemplos/relatorio-ficticio.md) | Para ver um relatório pronto |

## Fora do escopo
- Avaliar pessoas pelo número: as métricas são do time e do serviço.
- Métricas de produto (uso, conversão): Product Manager.
- Montar painel automático caro antes de medir à mão algumas vezes.
- Confiabilidade do serviço no dia a dia (alertas e metas de disponibilidade): `observabilidade`.

## Fontes
- [DORA, métricas de entrega de software](https://dora.dev/guides/dora-metrics/)
- [DORA, história das métricas: de quatro para cinco](https://dora.dev/insights/dora-metrics-history/)
- [DORA Quick Check](https://dora.dev/quickcheck/)
- Nicole Forsgren, Jez Humble e Gene Kim, *Accelerate*, 2018 ([Open Library](https://openlibrary.org/books/OL38041864M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: quatro métricas clássicas e a quinta (retrabalho), definições escritas, conta à mostra, comparação só com o próprio time |

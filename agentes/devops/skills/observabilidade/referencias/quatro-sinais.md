# Os quatro sinais e as metas

O livro de SRE do Google diz: se só der para medir quatro coisas de um serviço que atende usuários, meça estas.

| Sinal | O que é | Como medir no começo | Cuidado |
|---|---|---|---|
| **Latência** | Quanto tempo leva para responder | Tempo de resposta da rota da jornada, em percentis (p50, p95, p99) | Separe a latência das respostas com erro: erro rápido puxa a média para baixo e engana |
| **Tráfego** | Quanta procura o serviço tem | Requisições por segundo ou por minuto, sessões ativas | Use a unidade que faz sentido para o serviço (pedidos, mensagens) |
| **Erros** | Quantas requisições falham | Taxa de respostas 5xx; também resposta "200" com conteúdo errado e resposta acima do tempo combinado | Erro que não vira código HTTP precisa de checagem de conteúdo |
| **Saturação** | Quão cheio o serviço está | O recurso mais apertado: memória, conexões do banco, disco, fila | Muitos sistemas pioram antes de 100%; latência subindo costuma ser o primeiro sinal |

## Indicador (SLI) e meta (SLO)
- **SLI** é a medida: "porcentagem de requisições ao /agendar respondidas com sucesso em menos de X ms".
- **SLO** é a meta para essa medida num período: "Y% em 30 dias".
- O ciclo é: medir o SLI, comparar com o SLO, decidir se precisa agir, agir.
- A meta é decisão de negócio. Pergunte à pessoa quanto de falha o cliente tolera e o que custa uma hora fora; o DevOps mostra o dado de hoje para a conversa.
- Exigir 100% é irreal e atrapalha: trava mudanças e encarece a solução. Uma meta realista deixa uma margem de falha aceitável (o *orçamento de erro*), que o time pode gastar mudando o sistema.

## Formas de medir, da mais simples para a mais completa
1. **Checagem de fora** (sintético): um serviço ou `curl` agendado chama a URL da jornada de tempos em tempos e mede status e tempo. Pega "fora do ar" e "lento" sem mexer no código.
2. **Logs da plataforma**: contar status e tempo a partir do log de acesso.
3. **Métricas da hospedagem**: CPU, memória, requisições, erros, já prontos no painel.
4. **Instrumentação no código** com OpenTelemetry: traces (o caminho de uma requisição), métricas e logs com o mesmo identificador, enviados para a ferramenta escolhida.

## Fontes
- [Monitoring Distributed Systems, os quatro sinais](https://sre.google/sre-book/monitoring-distributed-systems/)
- [Service Level Objectives](https://sre.google/sre-book/service-level-objectives/)
- [OpenTelemetry, sinais](https://opentelemetry.io/docs/concepts/signals/)

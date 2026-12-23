# Armadilhas

O guia do DORA lista erros comuns ao adotar as métricas. Resumo com as nossas palavras e o que fazer em vez disso.

| Armadilha | O que acontece | Faça assim |
|---|---|---|
| Transformar métrica em meta ("todo app publica várias vezes por dia até dezembro") | O time aprende a jogar com o número (lei de Goodhart) | Meta é melhorar o processo; o número só mostra se melhorou |
| Uma métrica para tudo | Melhora uma, piora outra, ninguém vê | Olhar as cinco juntas; vazão e instabilidade se equilibram |
| "Nosso setor não deixa" | Regulação vira desculpa para não mudar | Achar a menor melhoria possível dentro da regra |
| Comparar coisas diferentes (app de celular com sistema legado) | Conclusão errada | Comparar o serviço com ele mesmo no tempo |
| Cada equipe com sua métrica | Atrito e dedo apontado | As métricas são de todo o fluxo: dev, operação e publicação |
| Competição entre times | Esconde problema para não perder | Comparar só com o próprio passado; celebrar progresso |
| Medir mais do que melhorar | Meses montando integração e nenhuma mudança | Começar com conversa e Quick Check; automatizar depois |

## Achados da pesquisa que ajudam a conversa
- Velocidade e estabilidade não são troca: na pesquisa do DORA as métricas andam juntas, e quem vai bem numa costuma ir bem nas outras.
- As métricas servem para qualquer tecnologia, mas funcionam melhor por aplicação ou serviço.
- Mudanças menores são o caminho mais citado para melhorar as cinco: passam mais rápido e são mais fáceis de voltar.

## Fonte
- [DORA, métricas de entrega de software: pitfalls, key insights e next steps](https://dora.dev/guides/dora-metrics/)

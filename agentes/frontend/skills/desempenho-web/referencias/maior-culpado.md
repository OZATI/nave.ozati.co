# Maior culpado: sintoma e correção rápida

Só as correções que cabem num PR pequeno. O porquê de cada uma, e o que fazer quando não bastam, está na skill `velocidade-e-rede` (camadas 1 a 3 e orçamento).

| Sintoma no relatório | Métrica que piora | Correção rápida | Onde ler mais |
|---|---|---|---|
| Elemento do LCP é uma imagem grande | LCP | Formato moderno (AVIF ou WebP), `srcset` com tamanhos, comprimir | `velocidade-e-rede`, rede, item imagens |
| Imagem do LCP com `loading="lazy"` | LCP | Tirar o `lazy` dessa imagem; web.dev diz para nunca adiar a imagem do LCP | [Optimize LCP](https://web.dev/articles/optimize-lcp) |
| Imagem do LCP descoberta tarde (fundo em CSS, inserida por script) | LCP | Pôr no HTML como `<img>` ou fazer `preload` com `fetchpriority="high"` | [Optimize LCP](https://web.dev/articles/optimize-lcp) |
| CSS ou JS bloqueando a pintura no `<head>` | LCP, FCP | JS com `defer` ou `type="module"`; juntar o CSS da primeira vista | `velocidade-e-rede`, camada 1 e 2 |
| Fonte atrasando o texto | LCP | `font-display: swap` e `preload` só da fonte da primeira vista | `velocidade-e-rede`, camada 1 |
| Tela pula: imagem, vídeo ou iframe sem tamanho | CLS | `width` e `height`, ou `aspect-ratio` no CSS | [Optimize CLS](https://web.dev/articles/optimize-cls) |
| Tela pula: banner, aviso ou anúncio entra por cima do conteúdo | CLS | Reservar o espaço antes ou mostrar sem empurrar o conteúdo | [Optimize CLS](https://web.dev/articles/optimize-cls) |
| Tarefas longas (mais de 50 ms) no carregamento | TBT, INP | Adiar o que não é da primeira vista; dividir trabalho grande; tirar biblioteca que não é usada | [Optimize long tasks](https://web.dev/articles/optimize-long-tasks) |
| Script de terceiro (chat, pixel, mapa) no topo | LCP, TBT | Carregar depois da página abrir ou ao interagir | `velocidade-e-rede`, terceiros na camada 4 |
| Imagens abaixo da dobra baixando logo no início | LCP (compete por banda) | `loading="lazy"` nelas (não na do LCP) | `velocidade-e-rede`, camada 3 |
| Pacote JS enorme numa página simples | TBT | Ver o que o build inclui; importar só o necessário; carregar sob demanda | `velocidade-e-rede`, orçamento |

## Quando não é correção rápida
Passe para a `velocidade-e-rede` quando o culpado for: tempo até o primeiro byte do servidor, cache e CDN, muitos domínios de fora, efeito 3D ou vidro, ou quando o orçamento do projeto precisa ser revisto.

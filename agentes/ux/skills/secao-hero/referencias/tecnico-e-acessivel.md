# Hero técnico: acessível, rápido e no celular

Esta é a parte que o Frontend implementa. O UX entrega a lista e confere no fim.

## Acessibilidade (WCAG 2.2)
| Item | Critério | Como cumprir |
|---|---|---|
| Texto sobre imagem legível | 1.4.3 Contraste mínimo: 4,5:1, ou 3:1 em texto grande | Camada escura, gradiente ou desfoque atrás do texto; medir no pior ponto da foto |
| Botão visível | 1.4.11 Contraste de não texto: 3:1 | Borda ou fundo do botão contra o fundo do hero |
| Movimento que pode parar | 2.2.2 Pausar, parar, ocultar | Vídeo, carrossel ou animação com mais de 5 s precisa de botão de pausar |
| Respeitar quem pede menos movimento | `prefers-reduced-motion` | Desligar parallax, vídeo e partículas quando a pessoa pede |
| Cabe em tela estreita | 1.4.10 Reflow: 320 px sem rolar para o lado | Título com `clamp()`, sem largura fixa |
| Um título principal | 1.3.1 Informação e relações | Um `<h1>`, dentro do hero, com o texto de verdade |
| Imagem com sentido | 1.1.1 Conteúdo não textual | `alt` descritivo; `alt=""` se for só enfeite |

## Desempenho (Core Web Vitals)
- **LCP** (quanto tempo o maior elemento da tela leva para aparecer) bom é até 2,5 s para pelo menos 75% das visitas ([web.dev](https://web.dev/articles/optimize-lcp)). No hero, o LCP quase sempre é a foto ou o título.
- A imagem do hero **nunca** usa `loading="lazy"`. No levantamento do web.dev, a página mediana com lazy loading teve LCP de 3.546 ms, contra 2.922 ms sem ([web.dev](https://web.dev/articles/lcp-lazy-loading)).
- Use `fetchpriority="high"` na imagem do hero ([web.dev](https://web.dev/articles/fetch-priority)).
- Informe `width` e `height` (ou `aspect-ratio`) para a página não pular ao carregar (CLS, salto de layout) ([web.dev](https://web.dev/articles/cls)).
- Use `<picture>` para um recorte por tela e formatos leves (AVIF ou WebP) ([MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture)).
- Fonte do título: carregue cedo e use `font-display: swap` para o texto aparecer mesmo antes da fonte.

## Esqueleto de referência (tela dividida, com imagem)
```html
<section class="hero hero--dividido">
  <div class="hero-texto">
    <h1>Sua equipe responde clientes em minutos.</h1>
    <p class="hero-sub">Agentes de IA no WhatsApp da sua empresa. Nada sai sem o seu ok.</p>
    <div class="hero-acoes">
      <a class="botao" href="/contato?origem=topo">Quero implantar</a>
      <a class="botao botao--secundario" href="#como">Ver como funciona</a>
    </div>
  </div>
  <picture>
    <source media="(max-width: 600px)" srcset="hero-celular.avif" type="image/avif">
    <img src="hero.avif" alt="Painel com conversas respondidas (dados fictícios)"
         width="1200" height="900" fetchpriority="high" decoding="async">
  </picture>
</section>
```
```css
.hero--dividido { display: grid; gap: 2rem; grid-template-columns: 1fr; min-height: 85svh; align-items: center; }
@media (min-width: 900px) { .hero--dividido { grid-template-columns: 1.1fr 1fr; } }
.hero h1 { font-size: clamp(2rem, 5vw + 1rem, 4.5rem); line-height: 1.1; }
@media (prefers-reduced-motion: reduce) { .hero * { animation: none !important; transition: none !important; } }
```
Exemplo ilustrativo; adapte à classe e à escala do projeto.

## No celular: a lista
- A ordem é texto, botão e visual. O botão aparece sem rolar em um celular de 360×640.
- Altura em `svh` (altura menor da tela), não `vh`, para a barra do navegador não cortar o botão.
- Toque: botão com pelo menos 44×44 px. O mínimo da WCAG 2.5.8 é 24×24; 44 é o recomendado pela Apple.
- Menu não cobre o título.

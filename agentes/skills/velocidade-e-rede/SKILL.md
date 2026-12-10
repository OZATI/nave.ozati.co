---
name: velocidade-e-rede
versao: 0.2.0
licenca: MIT
idioma: pt-BR
description: Revisa e reorganiza uma página web em camadas de carregamento para abrir rápido em 4G e 3G, sem travar o aparelho. Decide o que vem do servidor, o que o CDN entrega, o que espera a página abrir e como carregar efeitos pesados (3D, vidro/blur, partículas). Use ao criar ou mudar uma página, antes de cada deploy, quando alguém disser "está lento", "está travando", "pesado no celular", ou quando entrar efeito visual novo.
---

# Velocidade e rede · skill da NAVE

Uma página rápida não é a que tem menos coisas. É a que entrega **cada coisa na hora certa**: primeiro o que a pessoa precisa ver, depois o resto, e os enfeites só quando o aparelho aguenta.

Esta skill é genérica: vale para HTML puro, React, Angular, Vue, Next, WordPress ou loja. Os princípios vêm das fontes no fim (web.dev, MDN, *High Performance Browser Networking*, Lighthouse, HTTP Archive). Não invente número: meça.

## As duas contas que decidem tudo

1. **Rede: latência × tamanho.** Cada ida e volta ao servidor (RTT) custa caro no celular. No perfil Slow 4G do Lighthouse, um RTT é 150 ms. Abrir uma conexão HTTPS nova custa cerca de 3 RTT antes do primeiro byte. Em 3G (RTT de ~300 ms), **a latência pesa mais que o tamanho**: cortar idas e voltas rende mais que espremer kilobytes.
2. **Aparelho: trabalho por quadro.** A tela redesenha até 60 vezes por segundo, ~16 ms por quadro. Script longo, blur grande ou 3D sem limite estouram esse tempo e a página "lagga", mesmo com a rede boa.

```
                rede (o que baixa)                     aparelho (o que processa)
  pedido ──► DNS ► conexão ► TLS ► HTML ► CSS ──► monta ► pinta ► compõe ► responde ao toque
             └──────── RTT conta aqui ───────┘     └──── 16 ms por quadro conta aqui ────┘
```

## As 5 camadas de carregamento

Toda peça da página entra em uma camada. Na dúvida, desça uma camada.

| Camada | O que entra | Como carrega | Meta |
|---|---|---|---|
| **0 · Servidor e borda** | HTML pronto, cabeçalhos, cache, compressão, redirecionamentos | Servidor gera ou CDN entrega da borda. HTML com `no-cache` (sempre confere), arquivos com nome versionado e cache de 1 ano (`immutable`) | Primeiro byte ≤ 600 ms |
| **1 · Primeira vista** | O que aparece sem rolar: título, texto, botão principal, 1 imagem de destaque | No HTML. CSS crítico em **1 arquivo** (ou embutido se for pequeno). Fonte do texto com `preload` e `font-display: swap`. Imagem principal com `fetchpriority="high"`, nunca `loading="lazy"` | Pinta em ≤ 1,8 s no Slow 4G |
| **2 · Interação** | Menu, botões, formulários, troca de tema e idioma | JS com `defer` ou `type="module"`, nada síncrono no `<head>`. Tarefas longas quebradas em pedaços ≤ 50 ms | INP ≤ 200 ms |
| **3 · Abaixo da dobra** | Seções que a pessoa só vê rolando, imagens, vídeos, widgets | `loading="lazy"` em imagem e iframe; `content-visibility: auto` em seção longa; JS da seção só quando ela chega perto (IntersectionObserver) | Não atrasa as camadas 0 a 2 |
| **4 · Enfeite** | 3D, vidro/blur, partículas, céu animado, parallax, vídeo de fundo | Só depois do `load`, só se o aparelho e a rede aguentam (modo leve abaixo), parado quando sai da tela ou a aba some, desligado com "reduzir movimento" | Zero impacto nas metas |

Terceiros (pixel, analytics, chat, mapa, fonte de fora) entram na **camada 4**, depois do consentimento quando for o caso. Cada domínio de fora custa uma conexão nova (cerca de 3 RTT). No Slow 4G isso dá ~450 ms se travar a tela.

## Servidor, CDN ou navegador: quem faz o quê

| Pergunta | Resposta |
|---|---|
| O conteúdo é igual para todo mundo? | Gere **antes** (HTML estático ou pré-renderizado) e deixe o **CDN** entregar. É o mais rápido e o que aguenta pico sem balanceador. |
| Muda por pessoa (carrinho, login, painel)? | Servidor ou API, num **endereço separado** (ex.: `api.seusite.com`). Se a API cair ou ficar lenta, a página continua de pé. |
| É dado que muda pouco (lista de produtos, nota de avaliação)? | API com cache curto na borda (`s-maxage`, `stale-while-revalidate`). A página mostra um valor e atualiza depois. |
| É só visual? | Navegador, na camada 4, com orçamento. |

**Balanceamento de carga** só entra quando há servidor de verdade (API, chat, formulário). Site estático já é distribuído pelo CDN. Antes de pôr um balanceador, confira: cache do CDN funcionando? HTML pequeno? Arquivos versionados? Quase sempre o gargalo está aí.

## Rede: 4G, 3G e conexão ruim

1. **Corte idas e voltas** antes de cortar kilobytes:
   - HTTP/2 ou HTTP/3 ligado (o HTTP/3 abre a conexão com menos RTT);
   - CSS de primeira vista num arquivo só;
   - nenhum domínio de fora na camada 1;
   - `preconnect` só para o domínio que a camada 1 usa de verdade;
   - `103 Early Hints` se o servidor ou CDN suportar.
2. **Comprima:** brotli ou gzip em todo texto (HTML, CSS, JS, SVG, JSON).
3. **Cache certo:**
   - HTML `no-cache`;
   - arquivo com hash ou `?v=` no nome: `public, max-age=31536000, immutable`;
   - trocar arquivo sem trocar o nome = visitante preso na versão velha.
4. **Imagens:**
   - AVIF ou WebP;
   - `width` e `height` sempre (evita pulo de layout);
   - `srcset` para o celular não baixar a imagem de computador.
5. **Modo leve automático:** ligue um atributo no `<html>` (ex.: `data-carga="leve"`) quando:
   - `navigator.connection.saveData` estiver ligado, ou o cabeçalho `Save-Data: on` chegar;
   - `navigator.connection.effectiveType` for `slow-2g`, `2g` ou `3g`;
   - opcional, aparelho fraco: `navigator.deviceMemory` ≤ 2 ou `hardwareConcurrency` ≤ 4. Use com cuidado e meça.

   Essas APIs só existem no Chrome e no Android. No Safari, o modo leve depende de "reduzir movimento" e de um botão manual. O modo leve desliga a camada 4 inteira.
6. **Volta rápida:** não quebre o *back/forward cache*. Nada de `unload`, e nada de `Cache-Control: no-store` no HTML sem motivo. Para o próximo clique provável, existem as *Speculation Rules* (pré-carregar a próxima página), mas só onde há certeza.

## Efeitos pesados

Vidro (blur), 3D e animação têm regras próprias, em [referencias/efeitos-pesados.md](referencias/efeitos-pesados.md). Resumo: só na camada 4, sempre com alternativa leve, parados fora da tela e desligados com "reduzir movimento".

## Orçamento (comece por aqui e ajuste com motivo)

| Item | Primeira vista |
|---|---|
| HTML comprimido | ≤ 30 KB |
| CSS que trava a tela | ≤ 45 KB, 1 arquivo |
| JS da primeira vista | ≤ 60 KB comprimido, sem script síncrono |
| Fontes da primeira vista | ≤ 50 KB, 1 ou 2 arquivos, `swap` |
| Total da primeira carga | ≤ 400 KB |
| Terceiros na primeira vista | 0 |
| Metas de campo (Core Web Vitals, 75% das visitas) | LCP ≤ 2,5 s · INP ≤ 200 ms · CLS ≤ 0,1 |
| Metas de laboratório (Lighthouse celular) | FCP ≤ 1,8 s · TBT ≤ 200 ms · nota ≥ 90 |

O orçamento fica num arquivo de parâmetros versionado (exemplo: `ferramentas/desempenho.exemplo.json`) e o teste lê dele. Mudou o número, anote o motivo.

## Passo a passo (ciclo)

Rode ao criar ou mudar uma página, antes de cada deploy e quando aparecer efeito novo.

1. **Medir antes.**
   - `python3 ferramentas/primeira-vista.py --url <endereço> --perfil 4g-lento`, e de novo com `--perfil 3g`: mede bytes, pedidos que travam a tela, cache e compressão, sem navegador.
   - Lighthouse celular, 3 rodadas, vale a mediana: `npx lighthouse <endereço> --only-categories=performance --form-factor=mobile`.
   - Se o site já tem visitas: dados de campo no CrUX ou no PageSpeed Insights.
   **Pronto quando:** há uma medida anotada por perfil (4G lento e 3G), com data e endereço.
2. **Inventário por camada.** Liste cada CSS, JS, fonte, imagem, terceiro e efeito, e marque a camada (0 a 4) onde ele está hoje e onde deveria estar.
   **Pronto quando:** todo arquivo baixado na primeira carga está na lista com camada atual e camada certa.
3. **Efeitos.** Para cada vidro, 3D, canvas e animação, confira a lista da seção "Efeitos pesados": tem alternativa sólida? Para fora da tela? Respeita o modo leve e o "reduzir movimento"? Detalhes em [referencias/efeitos-pesados.md](referencias/efeitos-pesados.md).
   **Pronto quando:** cada efeito tem sim ou não nas quatro perguntas, e cada não virou item de correção.
4. **Corrigir na ordem do ganho:**
   1. o que trava a primeira vista (CSS espalhado, JS síncrono, fonte `block`, terceiro no `<head>`);
   2. cache e compressão;
   3. tarefas longas;
   4. efeitos.
   **Pronto quando:** os itens da camada 1 estão corrigidos ou anotados com o motivo de ficarem.
5. **Medir depois** com o mesmo perfil e comparar. Sem medida, escreva "não medido". Não prometa porcentagem.
   **Pronto quando:** há antes e depois no mesmo perfil, ou a linha "não medido" com o motivo.
6. **Testar no aparelho real:** celular de entrada no 4G, com Wi-Fi desligado, e no "reduzir movimento". Lab não substitui aparelho.
   **Pronto quando:** o teste no aparelho foi feito e anotado, ou o relatório diz que não foi.
7. **Relatório** `VELOCIDADE-RELATORIO.md`: data, página, perfil, antes e depois, o que mudou de camada, o que ficou de fora e por quê.
   **Pronto quando:** o relatório existe e tem a linha "o que não conferi".

## O que não fazer

- Esconder página inteira atrás de tela de carregamento (spinner) para "parecer" rápida.
- Preload de tudo: preload compete com o que importa. Só a fonte e a imagem da primeira vista.
- `loading="lazy"` na imagem principal.
- Trocar o efeito por um vídeo pesado achando que é mais leve.
- Medir só no computador do escritório com fibra.

## Arquivos desta skill

| Arquivo | Abrir quando |
|---|---|
| [referencias/efeitos-pesados.md](referencias/efeitos-pesados.md) | No passo 3, ao revisar vidro, 3D, canvas ou animação |

## Fora do escopo

- Trocar a hospedagem, o CDN ou o plano do servidor: a skill aponta o gargalo, quem decide é a pessoa.
- Reescrever o site em outro framework para ganhar velocidade.
- Otimizar o servidor de API ou o banco de dados (é trabalho do Backend).
- Prometer nota do Lighthouse ou ganho de conversão sem medida.

## Fontes (consultadas em 09/12/2026)

| Tema | Fonte | O que sustenta |
|---|---|---|
| Metas de campo | [web.dev · Web Vitals](https://web.dev/articles/vitals), [LCP](https://web.dev/articles/lcp), [INP](https://web.dev/articles/inp), [CLS](https://web.dev/articles/cls) | LCP 2,5 s, INP 200 ms, CLS 0,1 no percentil 75 |
| Perfil de laboratório | [Lighthouse · throttling](https://github.com/GoogleChrome/lighthouse/blob/main/docs/throttling.md) | Slow 4G: 150 ms RTT, ~1,6 Mbps, CPU 4× mais lenta |
| Rede e latência | [High Performance Browser Networking (Ilya Grigorik, O'Reilly, livre)](https://hpbn.co/), capítulos [latência e banda](https://hpbn.co/primer-on-latency-and-bandwidth/) e [redes móveis](https://hpbn.co/mobile-networks/) | Por que RTT manda no celular; custo de conexão nova |
| Caminho crítico | [web.dev · Critical rendering path](https://web.dev/articles/critical-rendering-path), [Optimize LCP](https://web.dev/articles/optimize-lcp), [Fetch Priority](https://web.dev/articles/fetch-priority), [Fontes](https://web.dev/articles/font-best-practices) | Camada 1 |
| Custo do JS | [The cost of JavaScript (Addy Osmani, V8)](https://v8.dev/blog/cost-of-javascript-2019), [Long tasks](https://web.dev/articles/optimize-long-tasks), [The Performance Inequality Gap (Alex Russell)](https://infrequently.org/2024/01/performance-inequality-gap-2024/) | Camada 2 e orçamento de JS para aparelho de entrada |
| Abaixo da dobra | [content-visibility](https://web.dev/articles/content-visibility), [lazy loading](https://web.dev/articles/browser-level-image-lazy-loading) | Camada 3 |
| Cache | [web.dev · HTTP cache](https://web.dev/articles/http-cache), [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111), [bfcache](https://web.dev/articles/bfcache) | Camada 0 e volta rápida |
| HTTP/3, Early Hints, pré-carga | [RFC 9114](https://www.rfc-editor.org/rfc/rfc9114), [MDN · 103 Early Hints](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status/103), [MDN · Speculation Rules](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API) | Menos idas e voltas |
| Modo leve | [web.dev · Adaptive loading](https://web.dev/articles/adaptive-loading-cds-2019), [MDN · Save-Data](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Save-Data), [MDN · effectiveType](https://developer.mozilla.org/en-US/docs/Web/API/NetworkInformation/effectiveType) | Desligar a camada 4 em rede ou aparelho fraco |
| Animação | [web.dev · Compositor-only properties](https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count), [Animations guide](https://web.dev/articles/animations-guide), [MDN · animação CSS × JS](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/CSS_JavaScript_animation_performance), [Page Visibility](https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API) | `transform`/`opacity`; parar fora da tela |
| Vidro | [MDN · backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter), [prefers-reduced-transparency](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-transparency), [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion) | Alternativa sólida e preferências do sistema |
| 3D | [three.js · otimizar muitos objetos](https://threejs.org/manual/#en/optimize-lots-of-objects), [Discover three.js · dicas](https://discoverthreejs.com/tips-and-tricks/), [glTF (Khronos)](https://github.com/KhronosGroup/glTF), [glTF-Transform](https://github.com/donmccurdy/glTF-Transform), [meshoptimizer](https://meshoptimizer.org/), [OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas) | Modelo comprimido, poster, DPR limitado |
| Dados reais | [CrUX](https://developer.chrome.com/docs/crux), [HTTP Archive · Web Almanac 2024, desempenho](https://almanac.httparchive.org/en/2024/performance), [Top Core Web Vitals recommendations](https://web.dev/articles/top-cwv) | Como a web real se comporta |
| Casos de negócio | [WPO Stats](https://wpostats.com/) | Estudos de caso de velocidade × conversão. Cite o caso original, não o resumo |

Os custos de vidro e 3D em cada aparelho mudam com a versão do navegador. Por isso a skill manda **medir no aparelho**, em vez de prometer número.

## Versões
- **0.2.0 (09/12/2026):** critério de pronto em cada passo, "Fora do escopo", efeitos pesados movidos para `referencias/`.
- **0.1.0 (09/12/2026):** primeira versão: 5 camadas, servidor × CDN × navegador, rede 4G/3G, vidro, 3D, orçamento, medidor sem navegador (`ferramentas/primeira-vista.py`).

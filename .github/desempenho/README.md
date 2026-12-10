# Orçamento de desempenho da página inteira (QA de arquitetura)

Dono: oz CI/CD. Pedido do Kenio (canal NAVE, seq 2057): o QA olhava uma seção por vez e o peso somava sem alarme.
Este teste mede **a página inteira** e reprova quando ela passa do orçamento.

## Como rodar

```bash
cd .github/desempenho
npm install                                   # uma vez (Lighthouse e Puppeteer)
node orcamento-pagina.mjs                     # mockup local http://127.0.0.1:8765/pagina/, 4 páginas, 3 rodadas
node orcamento-pagina.mjs --so home,blog      # só algumas páginas
node orcamento-pagina.mjs --base https://nave.ozati.co/ --vezes 5   # prévia ou produção
node orcamento-pagina.mjs --rotulo antes      # --rotulo põe um nome no relatório (antes, depois, no-ar)
```

### Antes e depois

Rode em `main` (ou no ar) com `--rotulo antes`, mude, rode de novo com `--rotulo depois` e compare:

```bash
node comparar.mjs relatorios/<data>_antes_orcamento.json relatorios/<data>_depois_orcamento.json
```

Imprime uma tabela por página (antes, depois, variação) e avisa o que piorou mais de 10%. Use o mesmo computador, parado, nos dois lados.

Leva ~6 min para as 4 páginas. **Passa** quando imprime `RESULTADO: APROVADO` (código 0; 1 = reprovado, 2 = erro).
A última linha é JSON (para o CI). Relatório completo e o Lighthouse em HTML ficam em `relatorios/` (fora do git).
No GitHub: workflow manual `Orçamento da página inteira` (`.github/workflows/orcamento-pagina.yml`).

## O que mede

| Parte | Ferramenta (fonte) | Medidas |
|---|---|---|
| Carga | [Lighthouse](https://github.com/GoogleChrome/lighthouse), celular em 4G lento (150 ms, 1,6 Mbps, CPU 4x), mediana de N | LCP, TBT, CLS, arquivos por tipo, KB |
| Página parada | [Puppeteer](https://pptr.dev) no Chrome sem tela: 5 s sem mexer, depois 5 s de medição, em celular (CPU 4x) e em computador (1440 px) | animações rodando (`document.getAnimations()`), quantas estão fora da tela, laços de `requestAnimationFrame` por ponto do código, bloqueio pela [Long Animation Frames API](https://developer.chrome.com/docs/web-platform/long-animation-frames), canvas |

Puppeteer no lugar de Playwright: é o mesmo motor que o Lighthouse usa por dentro, e a regra da equipe não usa Playwright.

## Limites (em `orcamento.json`; mude lá e registre na wiki NAVE/06)

| Medida | Limite | Reprova? | Por quê |
|---|---|---|---|
| LCP | 2,5 s | sim | Core Web Vitals "bom" ([web.dev](https://web.dev/articles/vitals)) |
| TBT | 200 ms | sim | limite "bom" do Lighthouse |
| CLS | 0,1 | sim | Core Web Vitals "bom" |
| Arquivos por página | 20 | sim | meta de 1 CSS e 1 JS montados por tipo de página |
| Arquivos CSS / JS | 2 / 4 | sim | idem; JS deixa folga para idioma e WebMCP sob demanda |
| KB total (gzip) | 400 | sim | `infra/desempenho.json` |
| HTML (gzip) | 30 KB | sim | `infra/lighthouse-budget.json` |
| Animações rodando, parada | 6 | sim | orçamento de movimento do diagnóstico (Cordenador) |
| Animações fora da tela | 0 | sim | fora da vista tem que pausar |
| Laços de `requestAnimationFrame` | 1 | sim | um laço só, compartilhado |
| Bloqueio parada (5 s) | 100 ms | sim | página parada não pode travar |
| Elementos na página | 1.500 | só aviso | DOM grande deixa tudo mais lento |
| Maior canvas | 2 megapixels | só aviso | céu em tela cheia |

Reprova pelo pior caso entre celular e computador.

## Cuidados
- **Cada rodada do Lighthouse abre um Chrome novo** e uma rodada sem pintura (`NO_FCP`) é repetida até 2 vezes. Se ainda falhar, a rede do computador estava ruim (confira com `curl -w '%{time_starttransfer}' https://www.google.com/`): meça de novo.
- **Mockup local não comprime**: os KB são estimados com gzip; o LCP sai pior que com o CDN. A medida que vale para publicar é a da prévia.
- **Computador ocupado** piora TBT, LCP e bloqueio. Contagens (arquivos, animações, laços) não mudam. Se só um tempo reprovar, repita.
- **Navegador sem placa de vídeo**: canvas e animações pesam mais que num aparelho comum. A ordem das causas se mantém.
- Não substitui o celular de verdade (passo 4 do `PLANO-QA.md`).

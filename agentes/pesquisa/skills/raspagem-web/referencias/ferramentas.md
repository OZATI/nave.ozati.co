# Ferramentas de leitura

Escolha pela forma do trabalho, não pela fama. Licenças conferidas no GitHub em 09/12/2026.

## Qual usar
| Trabalho | Primeira escolha | Alternativa | Licença |
|---|---|---|---|
| Uma página para texto limpo | [Jina Reader](https://github.com/jina-ai/reader): prefixo `https://r.jina.ai/` antes da URL | Navegador integrado da plataforma; [Trafilatura](https://github.com/adbar/trafilatura) no Python | Apache-2.0 / Apache-2.0 |
| Muitas páginas de um site, em Markdown | [Crawl4AI](https://github.com/unclecode/crawl4ai), local | [Firecrawl](https://github.com/firecrawl/firecrawl), local ou nuvem | Apache-2.0 / AGPL-3.0 |
| Raspagem estruturada em lote, com regras por campo | [Scrapy](https://github.com/scrapy/scrapy) | [Scrapling](https://github.com/D4Vinci/Scrapling) | BSD-3-Clause / BSD-3-Clause |
| Página que só aparece com JavaScript, clique ou login | Navegador integrado da plataforma | [Playwright](https://github.com/microsoft/playwright) | — / Apache-2.0 |
| Página que nada lê | Pedir à pessoa para abrir e colar o texto | — | — |

## Pagos (só com conta da pessoa e ok para gastar)
Firecrawl Cloud, Apify, Exa, Tavily. Preço e limite mudam; confira no site do serviço na hora de usar e diga o custo antes de rodar.

## Notas de licença
- **AGPL-3.0 (Firecrawl):** usar internamente é tranquilo. Oferecer um serviço a terceiros que rode o Firecrawl modificado obriga a abrir o código desse serviço. Na dúvida, prefira Crawl4AI.
- **Apache-2.0 e BSD-3-Clause:** uso livre, inclusive comercial, mantendo o aviso de licença.

## Como conferir que funcionou
- A página de teste volta com o título e o primeiro parágrafo iguais aos do navegador.
- Sem texto como "Enable JavaScript", "Access denied" ou "Just a moment". Se aparecer, ver [paginas-dificeis.md](paginas-dificeis.md).

## Instalação
Cada ferramenta documenta a própria instalação no README; siga o de lá, que muda com as versões. Não copie comandos daqui para não ficar desatualizado.

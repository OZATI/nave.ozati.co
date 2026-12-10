---
name: raspagem-web
versao: 0.2.0
licenca: MIT
idioma: pt-BR
description: Lê páginas da web e entrega texto limpo, tabela ou lista, cada linha com fonte e data. Use quando pedirem dados de sites, preços públicos, listas de concorrentes, conteúdo de várias páginas ou acompanhar uma página ao longo do tempo.
---

# Raspagem web

Ler a web como um bom visitante: **pedir licença, ler devagar, citar a fonte**. A palavra que guia esta skill é *rastro*: todo dado entregue aponta para a página e a hora em que foi lido.

## Quando usar
- Juntar dados públicos de um ou vários sites numa tabela (preços, catálogos, listas, contatos comerciais públicos).
- Transformar uma página longa em texto limpo para resumo ou para a Wiki.
- Repetir a mesma leitura de tempos em tempos e comparar.

Para pesquisa aberta ("o que se sabe sobre X"), use busca na web primeiro; esta skill entra quando já se sabe **quais páginas** ler.

## Regras
- Ler o `robots.txt` e os termos antes da primeira página de cada site e seguir o que dizem.
- Ler só o que está aberto ao público. Login, paywall e área de cliente só com a pessoa abrindo a sessão e autorizando aquele uso.
- Ir devagar: uma página por vez por site, com pausa entre elas (o padrão está em [pode-ou-nao.md](referencias/pode-ou-nao.md)).
- Guardar só o dado pedido. Dado pessoal de pessoa física fica fora, salvo pedido claro e base legal (LGPD).
- Usar a ferramenta gratuita e local primeiro; serviço pago só com conta da pessoa e ok dela para gastar.
- Copiar o texto como está. Número, preço e nome vêm da página, nunca de estimativa.

## Passo a passo
1. **Fechar o pedido.** Anotar: quais sites ou páginas, quais campos, formato (tabela, texto, planilha), quantas páginas no máximo e para quando.
   **Pronto quando:** a lista de páginas e a lista de campos estão escritas e a pessoa confirmou.
2. **Checar se pode.** Rodar `python3 scripts/checar-robots.py <url> [<url> ...]` e ler os termos do site. Seguir a tabela de [pode-ou-nao.md](referencias/pode-ou-nao.md).
   **Pronto quando:** cada site está marcado como *pode*, *pode com cuidado* ou *não pode*, com o motivo; os de *não pode* foram avisados e saíram da lista.
3. **Escolher a ferramenta.** Usar a registrada no onboarding do Pesquisa. Sem registro, seguir [ferramentas.md](referencias/ferramentas.md): uma página, Jina Reader ou navegador; muitas páginas, Crawl4AI ou Firecrawl; clique ou login, navegador integrado ou Playwright.
   **Pronto quando:** a ferramenta escolhida está anotada e uma página de teste voltou legível.
4. **Ler uma amostra.** Ler de 1 a 3 páginas e montar a tabela com os campos pedidos. Mostrar à pessoa antes de seguir.
   **Pronto quando:** a pessoa aprovou a amostra ou ajustou os campos.
5. **Ler o resto devagar.** Seguir a pausa definida no passo 2. Página que falhar entra numa lista de erros com o motivo; ver [paginas-dificeis.md](referencias/paginas-dificeis.md).
   **Pronto quando:** toda página da lista foi lida ou está na lista de erros.
6. **Limpar e conferir.** Tirar menu, rodapé e propaganda. Conferir 3 linhas ao acaso contra a página original.
   **Pronto quando:** as 3 linhas conferidas batem com a página; cada linha tem URL e data e hora da leitura.
7. **Entregar.** Usar o formato de [formato-entrega.md](referencias/formato-entrega.md).
   **Pronto quando:** a entrega tem resumo, tabela, lista de lacunas e a linha "o que não conferi".

## Entrega
- Resumo de 2 a 4 linhas: quantas páginas, quantos itens, o que chamou atenção.
- Tabela com os campos pedidos e as colunas `fonte` (URL) e `lido_em` (data e hora).
- Lacunas: campo vazio vira "não encontrado", nunca um palpite.
- O que não conferi: sites pulados, páginas com erro, campos que a página não mostra.

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/pode-ou-nao.md](referencias/pode-ou-nao.md) | No passo 2, para decidir se pode ler e em que ritmo |
| [referencias/ferramentas.md](referencias/ferramentas.md) | No passo 3, para escolher a ferramenta e ver a licença |
| [referencias/paginas-dificeis.md](referencias/paginas-dificeis.md) | Quando uma página volta vazia, bloqueada ou diferente do navegador |
| [referencias/formato-entrega.md](referencias/formato-entrega.md) | No passo 7, para montar a entrega |
| [scripts/checar-robots.py](scripts/checar-robots.py) | No passo 2, para ler o `robots.txt` de cada URL |
| [exemplos/pedido-e-entrega.md](exemplos/pedido-e-entrega.md) | Para ver um pedido e uma entrega no formato certo |

## Fora do escopo
- Driblar captcha, bloqueio, limite de acesso ou login de outra pessoa.
- Coletar e-mail, telefone ou perfil de pessoa física em massa.
- Publicar ou revender o conteúdo lido; a skill entrega para uso interno da pessoa.
- Monitoramento contínuo agendado: aqui só a leitura; o agendamento é da plataforma.

## Fontes
- [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)
- [urllib.robotparser, documentação do Python](https://docs.python.org/3/library/urllib.robotparser.html)
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)
- [Jina Reader](https://github.com/jina-ai/reader), [Crawl4AI](https://github.com/unclecode/crawl4ai), [Firecrawl](https://github.com/firecrawl/firecrawl), [Scrapling](https://github.com/D4Vinci/Scrapling), [Scrapy](https://github.com/scrapy/scrapy), [Trafilatura](https://github.com/adbar/trafilatura), [Playwright](https://github.com/microsoft/playwright)
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.2.0 | Novo padrão: critério de pronto em cada passo, amostra antes do lote, referências separadas, script do robots.txt, exemplo, fora do escopo e fontes |
| 0.1.0 | Primeira versão: 7 passos curtos |

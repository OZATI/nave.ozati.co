---
name: secao-hero
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Escolhe, escreve e confere a seção hero, a primeira tela de uma página (título, subtítulo, botão, prova e visual). Usa um catálogo de 11 estruturas (centralizado, tela dividida, imagem de ponta a ponta, tipografia em destaque, grade, demonstração, vídeo, formulário, busca, colagem e carrossel) e cobre texto, celular, acessibilidade e velocidade. Use quando for criar ou refazer a abertura de um site ou de uma página de anúncio, quando o topo "não converte" ou quando alguém mandar uma referência de hero para copiar a ideia.
---

# Seção hero

Esta skill monta a primeira tela de uma página: o que a pessoa vê antes de rolar e o que decide se ela fica. A palavra que guia é **primeira impressão**: em poucos segundos a pessoa precisa saber o que é, para quem é e o que clicar.

## Quando usar
- Site ou página de anúncio novo: definir a abertura.
- O topo "não converte": muita gente entra e pouca clica.
- Alguém mandou uma referência (site, print, vídeo) e quer "um hero assim".
- Comparar variantes de hero antes de decidir (como `hero-a`, `hero-b` e `hero-c` do site da NAVE).

**Quando não é esta skill:** a escala de títulos da página inteira é da `hierarquia-de-texto`; cores e contraste da marca, da `paleta-de-cores`; a auditoria completa de acessibilidade, da `acessibilidade-wcag`. Implementar o código é do Frontend.

## Regras
- Uma mensagem por hero. Se o cliente tem 3 recados, escolha 1 e mande os outros para as seções de baixo.
- A estrutura segue o material e o objetivo, não a moda. Sem foto boa, não existe imagem de ponta a ponta.
- O título diz o que é e para quem, em texto real dentro de um `<h1>`, nunca só como imagem.
- No máximo 1 botão principal e 1 secundário, com verbo e resultado ("Encomendar meu bolo", e não "Saiba mais").
- Prova só se for real e confirmada. Sem prova, o espaço fica vazio e marcado "falta confirmar".
- Nada gira sozinho: carrossel automático, não. Movimento com mais de 5 s tem pausa e respeita `prefers-reduced-motion`.
- A imagem do hero carrega primeiro: sem `loading="lazy"`, com `fetchpriority="high"`, `width` e `height`.
- O celular é desenhado junto, não depois: texto e botão na primeira tela de um 360×640.
- Referência de terceiros: copiar o padrão de layout, nunca a arte, a foto ou o texto. Citar quem mostrou.

## Passo a passo
1. **Entender o objetivo.** Perguntar: quem chega (de onde vem), qual a ação principal e a secundária, e que material existe (fotos, vídeo, print, prova).
   **Pronto quando:** as 3 respostas estão escritas e quem pediu confirmou.
2. **Escolher 2 estruturas.** Usar a tabela de escolha de [estruturas.md](referencias/estruturas.md) e comparar as duas melhores em força, risco e celular.
   **Pronto quando:** há uma tabela com 2 opções e uma escolhida, com o porquê em uma frase.
3. **Escrever o texto.** Título, subtítulo, botões e prova, seguindo [texto-e-prova.md](referencias/texto-e-prova.md). Escrever 2 ou 3 títulos alternativos.
   **Pronto quando:** as 6 peças estão escritas, ou marcadas "falta confirmar", e os títulos alternativos estão na lista.
4. **Rascunhar em 2 tamanhos.** Desenhar o hero no computador (1440 px) e no celular (360 px), em HTML simples ou no Figma. Passar a lista de [tecnico-e-acessivel.md](referencias/tecnico-e-acessivel.md) para o Frontend.
   **Pronto quando:** existem os 2 rascunhos e o botão principal aparece sem rolar nos dois.
5. **Conferir.** Rodar `python3 scripts/conferir_hero.py pagina.html`. Medir o contraste do texto no pior ponto da imagem e fazer o teste de apertar os olhos.
   **Pronto quando:** o script sai sem ERRO, o contraste está anotado e passa de 4,5:1 (3:1 em texto grande).
6. **Testar com gente.** Fazer o teste de 5 segundos com 5 pessoas do público (roteiro em `texto-e-prova.md`, com a skill `teste-com-usuario`).
   **Pronto quando:** 3 das 5 dizem o que a empresa faz e para quem, e acham o botão.
7. **Entregar.** Montar o relatório abaixo e pedir aprovação.
   **Pronto quando:** quem pediu aprovou ou pediu ajuste.

## Entrega
```markdown
## Hero: <página>, <data>
Objetivo: <ação principal> | Público: <de onde vem>
Estrutura escolhida: <nº e nome>, porque <uma frase>. Alternativa: <nº e nome>

| Peça | Texto |
|---|---|
| Título | ... |
| Subtítulo | ... |
| Botão principal / secundário | ... / ... |
| Prova | ... ou "falta confirmar" |
| Visual | ... |

**Rascunhos:** <computador> <celular>
**Script:** <0 erros, N avisos e quais>
**Contraste no pior ponto:** <x:1>
**Teste de 5 segundos:** <x de 5 acertaram>
**O que não conferi:** <ex.: não testei em iPhone; LCP só medido no computador>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/estruturas.md](referencias/estruturas.md) | No passo 2: as 11 estruturas, a tabela de escolha e o fundo falso |
| [referencias/texto-e-prova.md](referencias/texto-e-prova.md) | Nos passos 3 e 6: peças do texto, fórmulas de título, prova e testes |
| [referencias/tecnico-e-acessivel.md](referencias/tecnico-e-acessivel.md) | No passo 4: WCAG, LCP, CLS, celular e esqueleto em HTML |
| [scripts/conferir_hero.py](scripts/conferir_hero.py) | No passo 5: confere `<h1>`, botões, imagem, vídeo, carrossel e movimento |
| [exemplos/hero-padaria.md](exemplos/hero-padaria.md) | Para ver o caminho inteiro (caso fictício) |

## Fora do escopo
- Fotografar, gerar imagem ou editar vídeo (vídeo é do Editor de Vídeo).
- Escrever campanha e tom de voz da marca (é do Marketing).
- Implementar e publicar (é do Frontend, com ok do usuário).
- Configurar ferramenta de teste A/B.

## Fontes
Consultadas em 12/12/2026.
- Reel "5 popular hero section layouts", Ayda Dehghan (@aydadex), Instagram: as 5 primeiras estruturas do catálogo. Só a ideia de layout foi usada.
- [Scrolling and Attention, NN/g](https://www.nngroup.com/articles/scrolling-and-attention/): 57% do tempo na primeira tela, 74% nas duas primeiras.
- [The Fold Manifesto, NN/g](https://www.nngroup.com/articles/page-fold-manifesto/) e [Illusion of Completeness, NN/g](https://www.nngroup.com/articles/illusion-of-completeness/): primeira tela e fundo falso.
- [Auto-Forwarding Carousels, NN/g](https://www.nngroup.com/articles/auto-forwarding/) e [Carousel Usability, NN/g](https://www.nngroup.com/articles/designing-effective-carousels/): por que evitar carrossel; no máximo 5 slides.
- [Ensure High Contrast for Text Over Images, NN/g](https://www.nngroup.com/articles/text-over-images/): camada, gradiente e desfoque.
- [The Aesthetic-Usability Effect, NN/g](https://www.nngroup.com/articles/aesthetic-usability-effect/): o visual muda a percepção de uso.
- WCAG 2.2, W3C: [1.4.3 Contraste](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [1.4.11 Contraste de não texto](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html), [2.2.2 Pausar, parar, ocultar](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html), [1.4.10 Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
- web.dev: [Optimize LCP](https://web.dev/articles/optimize-lcp), [Lazy loading e LCP](https://web.dev/articles/lcp-lazy-loading), [Fetch Priority](https://web.dev/articles/fetch-priority), [CLS](https://web.dev/articles/cls).
- MDN: [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), [`<picture>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/picture).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 11 estruturas, texto e prova, técnico e acessível, script `conferir_hero.py` testado nas 4 aberturas do site |

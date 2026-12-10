# Efeitos pesados: vidro, 3D e animação

Consulta do passo 3 da skill [velocidade-e-rede](../SKILL.md). Fontes na tabela de fontes da skill.


## Vidro (glass, `backdrop-filter: blur`)
O blur refaz o desfoque do que está **atrás** do elemento a cada quadro em que algo atrás se mexe. O custo cresce com a área e com o raio do blur.
- **Use pouco e pequeno:** barra, cápsula, menu aberto. Nunca a tela inteira, nunca vidro dentro de vidro.
- **Raio baixo:** comece com 8 a 12 px. Raio grande custa mais e quase não muda o visual no celular.
- **Não anime o blur** (`transition: backdrop-filter`). Anime só `opacity` de uma camada por cima.
- **Nada animado atrás do vidro**, ou o desfoque é refeito sem parar: céu, partículas, vídeo.
- **Alternativa sólida obrigatória:** no modo leve, em `prefers-reduced-transparency: reduce` e onde `@supports` falhar, troque por cor sólida com leve transparência.

## 3D (WebGL, three.js, cenas, modelos)
- **Camada 4 sempre:** a primeira vista mostra uma imagem estática (poster) do 3D. A cena carrega depois do `load`, ou quando entra na tela, ou no primeiro toque.
- **Peso do modelo:**
  - glTF/GLB comprimido (Draco ou meshopt);
  - texturas em KTX2/Basis;
  - orçamento de bytes por cena anotado no projeto.
- **Densidade de pixels:** limite o `devicePixelRatio` a 1,5–2 (no modo leve, 1). É o ajuste que mais alivia celular.
- **Pare quando não aparece:** `IntersectionObserver` + `visibilitychange` param o loop de `requestAnimationFrame`. Cena parada não redesenha.
- **Trabalho pesado fora da tela principal:** `OffscreenCanvas` num Worker, onde houver suporte.
- **Sem 3D:** com "reduzir movimento", no modo leve ou sem WebGL, fica o poster.

## Animação em geral
- Anime só `transform` e `opacity`: elas rodam no compositor, sem refazer layout e pintura. `top`, `left`, `width`, `height`, `box-shadow` e `filter` animados custam caro.
- `will-change` só no elemento que vai animar agora, e tire depois. Em excesso, gasta memória de vídeo.
- Canvas 2D (céu, partículas): quantidade proporcional à área, `devicePixelRatio` limitado, loop parado fora da tela.
- Respeite `prefers-reduced-motion`: sem movimento contínuo, sem parallax.

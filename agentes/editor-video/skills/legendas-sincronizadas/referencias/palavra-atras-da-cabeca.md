# Palavra atrás da cabeça e estilo próprio de legenda

Fluxo estudado na página "How I edited my captions reel with AI", de Shaan Johari (@viashaan), lida em 12/12/2026. O autor filmou e a IA (Claude Code com Remotion) fez o resto. Aqui está o método, em nossas palavras, sem copiar a arte.

## O efeito em camadas
Cada quadro é uma pilha, de trás para a frente:
```text
4  legenda pequena (na frente da pessoa)
3  pessoa recortada (máscara por quadro)
2  PALAVRA GRANDE (atrás da pessoa)
1  quadro original (fundo)
```
- **Palavra grande:** Anton em maiúsculas, branca, com cerca de 85% da largura. Fica parada depois que entra. A cabeça cobre uns 60% da altura das letras: o topo da cabeça chega um pouco acima da metade da palavra.
- **Para achar o topo da cabeça:** usar a máscara do quadro em que a palavra é dita, olhando só os 40% do meio da largura, para uma mão levantada não contar.
- **Mínimo de cobertura:** a cabeça precisa cobrir pelo menos 15% das letras. Com boné ou capuz pontudo, abaixar a palavra até chegar nisso, sem perder a leitura.
- **Entrada:** no quadro em que é dita, vai de 80% a 100% do tamanho em 6 quadros, passando uns 5% e voltando. Nunca fica mais larga que o quadro.
- **Legenda pequena:** Inter Bold, com cerca de 7% da largura e sombra suave, até 3 palavras, sempre acima da palavra grande, entre 15% e 65% da altura. A palavra grande não aparece de novo na legenda.

## Gravação
- Vídeo vertical de 5 a 10 s para o primeiro teste, com espaço livre acima da cabeça.
- Luz no rosto e no cabelo: borda nítida é o que faz o recorte convencer.
- Escolha como palavra grande a que carrega a frase: um número ou o assunto.

## Na nossa máquina
- Recorte: rembg com BiRefNet (modelo "birefnet-portrait"), só a partir do quadro da palavra até o fim, guardando a borda suave da máscara.
- Legenda pequena: `scripts/legendas.py` com `--altura` acima da palavra grande.
- Composição das 4 camadas: ffmpeg (`overlay` com a máscara) ou Remotion, com ok da licença.
- **Ainda não testado aqui:** os modelos não foram baixados (cerca de 1,5 GB) e a máquina está carregada. Primeiro teste: um clipe de 5 s.

## Como criar o estilo próprio do cliente
1. Juntar 3 a 5 reels com legendas que o cliente gosta e decupar com a skill `padroes-referencia`.
2. Escolher de cada um o que usar: fonte, tamanho, como a palavra entra e sai, posição, o que se mexe.
3. Duas fontes, uma cor de destaque.
4. Dar profundidade: algumas palavras atrás, outras na frente, e a câmera se mexendo um pouco.
5. Som em cada movimento: um "tique" ou "whoosh" baixo, embaixo da voz.
6. Revisar com notas no quadro exato, como para um editor. O autor levou 5 rodadas.
7. O que deu certo vira regra em `_marca/estilo-legenda.md`, que é lido em todo vídeo novo.

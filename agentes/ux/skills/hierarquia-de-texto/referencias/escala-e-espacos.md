# Escala e espaços

Ponto de partida para quando o cliente não tem escala de tipografia. Os valores em px são uma sugestão da NAVE para começar e ajustar na tela, não uma regra de norma. O que é regra vem marcado com a fonte.

## Níveis
| Nível | Para que serve | Ponto de partida | Peso | Altura da linha |
|---|---|---|---|---|
| Título da tela | A mensagem principal | Grande | Negrito ou seminegrito | Mais justa (por volta de 1,2) |
| Subtítulo | Abre cada grupo | Médio | Seminegrito | Por volta de 1,3 |
| Corpo | Texto corrido, listas | Pequeno (o tamanho base do sistema) | Normal | Por volta de 1,5 |
| Legenda e ajuda | Datas, dicas, notas | Igual ao corpo ou um pouco menor, sem perder contraste | Normal | Por volta de 1,5 |
| Rótulo de botão | Ação | Igual ao corpo | Seminegrito | Uma linha |

- No máximo 3 tamanhos visíveis por tela (NN/g, *Visual Hierarchy*). Legenda e rótulo usam o tamanho do corpo e se diferenciam por peso, cor com contraste ou espaço.
- No máximo 2 elementos grandes por tela, para que continuem se destacando (NN/g).
- Tamanho base do corpo: o do design system ou do guia da plataforma (Material no Android, Human Interface Guidelines no iOS). Não diminua o corpo para "caber mais".
- No CSS, a altura da linha sem unidade (ex.: `1.5`) é a forma preferida (MDN); o Frontend aplica.

## Espaços
- Espaço dentro do grupo menor que o espaço entre grupos. Título fica mais perto do texto que ele abre do que do bloco anterior.
- Use uma unidade de espaço e múltiplos dela (ex.: 4 ou 8 px), para tudo parecer alinhado.
- Linha de texto muito longa cansa; em tela larga, limite a largura do bloco de texto.

## O que a WCAG pede (nível AA)
- **1.4.4:** o texto pode ser ampliado a 200% sem perder conteúdo nem função.
- **1.4.12:** nada se perde se a pessoa aumentar altura da linha para 1,5 vez a fonte, espaço entre parágrafos para 2 vezes, entre letras para 0,12 vez e entre palavras para 0,16 vez. Ou seja: caixas de texto não podem ter altura fixa que corte o texto.
- **1.3.1 e 2.4.6:** o que parece título é marcado como título, e o título descreve o assunto.

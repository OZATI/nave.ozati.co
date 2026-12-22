# Critérios da WCAG 2.2 que o design decide

Recorte feito pela NAVE dos critérios em que a decisão nasce na tela (cor, tamanho, ordem, texto). Números, nomes e níveis conferidos na WCAG 2.2 da W3C em 12/12/2026. O texto de cada critério está resumido com as nossas palavras; em caso de dúvida, vale o original.

## Cor e contraste
| Critério | Nível | O que conferir no design |
|---|---|---|
| 1.4.1 Uso de cor | A | Cor nunca é o único jeito de dar informação, indicar ação ou diferenciar algo (ex.: campo com erro só em vermelho) |
| 1.4.3 Contraste (mínimo) | AA | Texto: 4,5:1. Texto grande (18 pt, ou 14 pt em negrito; cerca de 24 px e 18,5 px): 3:1 |
| 1.4.6 Contraste (melhorado) | AAA | Texto: 7:1; texto grande: 4,5:1. Só quando o cliente pedir AAA |
| 1.4.11 Contraste de elementos que não são texto | AA | Borda de campo, ícone que informa, estado de componente e partes de gráfico: 3:1 contra a cor vizinha |

A razão não é arredondada: 4,499:1 reprova em 4,5:1.

## Tamanho, zoom e espaço
| Critério | Nível | O que conferir |
|---|---|---|
| 1.4.4 Redimensionar texto | AA | Texto ampliado até 200% sem perder conteúdo nem função |
| 1.4.10 Refluxo | AA | Conteúdo cabe em 320 px CSS de largura sem rolar para os lados (exceto o que precisa de duas dimensões, como mapa e tabela grande) |
| 1.4.12 Espaçamento de texto | AA | Nada some se a pessoa aumentar: altura da linha 1,5 vez a fonte, espaço entre parágrafos 2 vezes, entre letras 0,12 vez e entre palavras 0,16 vez |
| 2.5.8 Tamanho do alvo (mínimo) | AA | Alvo de toque ou clique com pelo menos 24 por 24 px CSS, ou com espaço em volta que garanta isso (há exceções no critério) |

## Teclado e foco
| Critério | Nível | O que conferir |
|---|---|---|
| 2.1.1 Teclado | A | Tudo funciona pelo teclado |
| 2.1.2 Sem armadilha de teclado | A | O foco sempre consegue sair de um componente |
| 2.4.3 Ordem do foco | A | O foco segue uma ordem que preserva o sentido |
| 2.4.7 Foco visível | AA | Sempre dá para ver onde está o foco; o design precisa desenhar o estado de foco |
| 2.4.11 Foco não escondido (mínimo) | AA | O item com foco não fica totalmente coberto por barra fixa, aviso de cookies ou similar. Novo na 2.2 |

## Estrutura e textos
| Critério | Nível | O que conferir |
|---|---|---|
| 1.1.1 Conteúdo não textual | A | Toda imagem que informa tem texto alternativo; a decorativa é marcada como decorativa |
| 1.3.1 Informação e relações | A | Títulos, listas, tabelas e grupos de campos são estrutura, não só aparência |
| 2.4.2 Página com título | A | Cada página tem título que diz o assunto |
| 2.4.6 Títulos e rótulos | AA | Títulos e rótulos descrevem o assunto ou o objetivo |
| 3.3.1 Identificação de erro | A | O erro é apontado e descrito em texto |
| 3.3.2 Rótulos ou instruções | A | Todo campo que pede dado tem rótulo ou instrução |
| 3.3.8 Autenticação acessível (mínimo) | AA | Login não exige teste de memória ou quebra-cabeça sem alternativa. Novo na 2.2 |

## Movimento
| Critério | Nível | O que conferir |
|---|---|---|
| 2.2.2 Pausar, parar, ocultar | A | O que se move, pisca ou atualiza sozinho tem como pausar |
| 2.3.3 Animação a partir de interações | AAA | A animação disparada pela pessoa pode ser desligada. AAA, mas barato de atender com "reduzir movimento" |

## Mudança da 2.1 para a 2.2
O critério 4.1.1 (Parsing) foi removido na 2.2. Projeto que precisa declarar 2.0 ou 2.1 pode ainda ter que testar e relatar o 4.1.1.

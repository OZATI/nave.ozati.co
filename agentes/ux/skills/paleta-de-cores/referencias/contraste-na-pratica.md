# Contraste na prática

## Como o script calcula
`scripts/contraste.py` segue as definições da WCAG 2.2:
1. Cada canal (vermelho, verde, azul) vai de 0 a 255 para 0 a 1.
2. Se o valor é até 0,04045, divide por 12,92; senão, aplica ((valor + 0,055) / 1,055) elevado a 2,4.
3. Luminância = 0,2126 × vermelho + 0,7152 × verde + 0,0722 × azul.
4. Razão = (luminância da cor mais clara + 0,05) / (luminância da mais escura + 0,05). Vai de 1:1 a 21:1.

A saída mostra a razão com 2 casas, cortadas (não arredondadas), e decide com o valor cheio. Por isso `#777` sobre branco aparece como 4.47:1 e reprova em 4,5:1.

## Qual coluna olhar
| O que é | Coluna | Mínimo (AA) |
|---|---|---|
| Texto comum, até 18 pt (cerca de 24 px), ou até 14 pt (cerca de 18,5 px) se em negrito | `texto-normal` | 4,5:1 |
| Texto grande: 18 pt ou mais, ou 14 pt ou mais em negrito | `texto-grande` | 3:1 |
| Borda de campo, ícone que informa, foco, parte de gráfico | `nao-texto` | 3:1 |
| Projeto que pediu AAA (texto comum) | `AAA` | 7:1 |

O script sai com código 1 se algum par reprovar em texto normal. Para pares que são só borda ou texto grande, leia a coluna certa e ignore o código de saída.

## Formato do arquivo de pares
```
// texto    fundo      nome
#1F2937    #FFFFFF    texto principal
#FFFFFF    #2563EB    botão principal
```
Uma linha por par. `//` começa um comentário.

## Casos que pedem cuidado
- **Texto sobre imagem ou gradiente:** medir no ponto mais claro e no mais escuro atrás do texto; se não passar, usar faixa sólida ou sombra.
- **Transparência:** calcular a cor final já misturada com o fundo antes de medir.
- **Estado de foco e passar o mouse:** cada estado é um par novo.
- **Fonte muito fina:** a WCAG mede cor, não espessura. Fonte fina com contraste no limite fica difícil de ler; prefira subir o contraste.
- **Ferramenta do navegador:** o seletor de cores do Chrome DevTools mostra a razão e se passa em AA e AAA; serve para conferir o script na tela real.

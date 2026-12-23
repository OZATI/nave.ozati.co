# Exemplo: paleta de uma clínica

> **Caso fictício.** A Clínica Exemplo e as cores foram inventadas para mostrar o formato. A saída do script é real: foi gerada rodando `scripts/contraste.py` com essas cores.

## Pedido
"A marca da Clínica Exemplo é azul e verde. Monta a paleta do site e confere se dá para ler."

## Passo 1, o que existe
- Azul da marca `#2563EB` (logo e botões).
- Verde da marca `#16A34A` (botão "Agendar").
- Cinza `#6B7280` (textos de ajuda) sobre fundo `#F9FAFB`.

## Passo 4, pares conferidos
Arquivo `pares.txt`:
```
#2563EB #FFFFFF link e botão sobre fundo branco
#FFFFFF #16A34A texto branco no botão Agendar
#6B7280 #F9FAFB texto de ajuda
```
```
$ python3 scripts/contraste.py --arquivo pares.txt
texto	fundo	razao	texto-normal	texto-grande	nao-texto	AAA	nome
#2563EB	#FFFFFF	5.16:1	passa	passa	passa	reprova	link e botão sobre fundo branco
#FFFFFF	#16A34A	3.29:1	reprova	passa	passa	reprova	texto branco no botão Agendar
#6B7280	#F9FAFB	4.62:1	passa	passa	passa	reprova	texto de ajuda
```
Decisão: o verde da marca fica para ícones e detalhes (passa em `nao-texto`); o botão "Agendar" usa o azul `#2563EB` com texto branco, ou um verde mais escuro que passe em 4,5:1 (medir antes de propor).

## Entrega (trecho)
## Paleta: site da Clínica Exemplo, 12/12/2026
| Token | Cor | Uso | Pode ficar sobre |
|---|---|---|---|
| `cor-acao` | `#2563EB` | Botões e links | `cor-fundo` |
| `cor-texto-acao` | `#FFFFFF` | Texto dos botões | `cor-acao` |
| `cor-texto-secundario` | `#6B7280` | Ajuda e legendas | `cor-fundo` `#F9FAFB` |
| `cor-sucesso` | `#16A34A` | Ícone de confirmação, sempre com texto ao lado | `cor-fundo` |

**O que não conferi:** o verde mais escuro para o botão (ainda não medido); modo escuro não foi pedido; não vi em aparelho real.

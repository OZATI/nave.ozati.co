# Exemplo: tela de login

> **Caso fictício.** A tela e as cores foram inventadas para mostrar o formato. As razões de contraste foram calculadas de verdade com `../paleta-de-cores/scripts/contraste.py` para essas cores.

## Pedido
"Aprova a tela de login do Portal Exemplo? Vai para o Frontend amanhã."

## Passo 2, contraste medido
```
$ python3 ../paleta-de-cores/scripts/contraste.py "#9CA3AF" "#FFFFFF" "#FFFFFF" "#16A34A" "#D1D5DB" "#FFFFFF"
texto	fundo	razao	texto-normal	texto-grande	nao-texto	AAA	nome
#9CA3AF	#FFFFFF	2.53:1	reprova	reprova	reprova	reprova
#FFFFFF	#16A34A	3.29:1	reprova	passa	passa	reprova
#D1D5DB	#FFFFFF	1.47:1	reprova	reprova	reprova	reprova
```
- `#9CA3AF` é a cor do texto de ajuda abaixo da senha.
- Branco sobre `#16A34A` é o botão "Entrar" (texto de 16 px, sem negrito, então conta como texto normal).
- `#D1D5DB` é a borda dos campos.

## Entrega
## Acessibilidade WCAG 2.2 AA: login do Portal Exemplo, 12/12/2026
Base: só design (sem tela real) · Aparelho: celular e computador · Avaliado por: UX (agente)

| # | Critério WCAG | Onde | Problema | Medida | Sugestão |
|---|---|---|---|---|---|
| 1 | 1.4.3 Contraste (mínimo) | Texto de ajuda da senha | Cinza claro difícil de ler | 2,53:1 (meta 4,5:1) | Usar um cinza mais escuro e medir de novo |
| 2 | 1.4.3 Contraste (mínimo) | Botão "Entrar" | Texto branco sobre verde abaixo da meta | 3,29:1 (meta 4,5:1) | Escurecer o verde ou subir o texto para 18,5 px em negrito (passa a valer 3:1) |
| 3 | 1.4.11 Contraste não textual | Borda dos campos | Campo quase invisível no fundo branco | 1,47:1 (meta 3:1) | Borda mais escura |
| 4 | 1.4.1 Uso de cor | Erro de senha | Erro mostrado só com borda vermelha | sem medida | Mensagem em texto abaixo do campo e ícone |
| 5 | 2.4.7 Foco visível | Todos os campos | Design não tem estado de foco | sem medida | Desenhar o foco com contraste de 3:1 |

**Anotações para o Frontend:** ordem do foco e-mail → senha → "mostrar senha" → "Entrar" → "Esqueci a senha"; botão do olho com nome "Mostrar senha".
**O que não conferi:** sem tela real, então teclado, zoom de 200% e leitor de tela ficam para a revisão depois do PR.

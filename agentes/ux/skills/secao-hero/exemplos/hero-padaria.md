# Exemplo: hero de uma padaria com encomenda online (caso fictício)

**Pedido:** "Quero um site que mostre os bolos e receba encomenda."

## Passo 1: objetivo
- Quem chega: pessoas do bairro buscando bolo de aniversário, vindas do Google e do Instagram.
- Ação principal: encomendar bolo. Secundária: ver o cardápio.
- Material: 12 fotos boas de bolos, sem foto da equipe e sem avaliações confirmadas.

## Passo 2: duas estruturas comparadas
| | 3. Imagem de ponta a ponta | 5. Grade |
|---|---|---|
| Força | Desejo: um bolo bonito em tela cheia | Variedade: 4 bolos lado a lado |
| Risco | Texto sobre foto com pouco contraste | Nenhum bolo se destaca |
| Celular | Precisa de outro recorte | Vira coluna longa |
| Escolha | — | ✓ (o objetivo é escolher um bolo) |

## Passo 3: texto
- Título: "Bolo de aniversário feito no dia, com entrega no bairro."
- Subtítulo: "Escolha o sabor, a data e o tamanho. A gente confirma pelo WhatsApp."
- Botão principal: "Encomendar meu bolo". Secundário: "Ver cardápio".
- Prova: **falta confirmar.** Sem avaliações reais, o espaço fica vazio, nada de "4,9 estrelas".

## Passo 5: conferência
```text
python3 scripts/conferir_hero.py rascunho.html
[ERRO] Primeira imagem do hero com loading=lazy: bolo-chocolate.avif
```
O Frontend tirou o `loading="lazy"` da primeira foto e pôs `fetchpriority="high"`. Na segunda rodada: 0 erros.

## Passo 6: teste de 5 segundos
Das 5 pessoas, 4 disseram "padaria que faz bolo por encomenda" e as 5 acharam o botão.

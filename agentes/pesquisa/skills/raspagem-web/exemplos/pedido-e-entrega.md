# Exemplo: pedido e entrega

> **Exemplo ilustrativo.** Sites, preços e datas abaixo são fictícios (domínios `.example`, reservados para exemplo pela RFC 2606). Servem só para mostrar a forma.

## Pedido
"Quero os planos e preços dos três concorrentes: loja-a.example, loja-b.example e loja-c.example. Tabela com nome do plano, preço mensal e o que inclui."

## Passo 1, pedido fechado
- Páginas: `/planos` dos três sites.
- Campos: plano, preço mensal, inclui.
- Formato: tabela na conversa. Limite: 3 páginas. Prazo: hoje.
- Confirmado pela pessoa.

## Passo 2, checagem
```
$ python3 scripts/checar-robots.py https://loja-a.example/planos https://loja-b.example/planos https://loja-c.example/planos
https://loja-a.example/planos	pode
https://loja-b.example/planos	pode	crawl-delay=10
https://loja-c.example/planos	nao-pode
```
loja-c bloqueia `/planos` no robots.txt: avisada e fora da lista.

## Entrega
## Planos dos concorrentes — lido em 2026-01-15

**Resumo:** 2 de 3 sites lidos, 5 planos. loja-b não mostra preço do plano Empresa (só "fale conosco").

| plano | preço mensal | inclui | fonte | lido_em |
|---|---|---|---|---|
| Básico | R$ 00,00 | (texto da página) | https://loja-a.example/planos | 2026-01-15 10:02 |
| Pro | R$ 00,00 | (texto da página) | https://loja-a.example/planos | 2026-01-15 10:02 |
| Inicial | R$ 00,00 | (texto da página) | https://loja-b.example/planos | 2026-01-15 10:03 |
| Empresa | não encontrado | "fale conosco" | https://loja-b.example/planos | 2026-01-15 10:03 |

**Lacunas:** preço do plano Empresa da loja-b.

**Sites pulados:** loja-c.example — robots.txt bloqueia `/planos`.

**O que não conferi:** preços com impostos ou promoção por região; só a região padrão do site.

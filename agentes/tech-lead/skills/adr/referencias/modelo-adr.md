# Modelo de ADR

Copie, preencha e apague o que estiver entre `<>`. As seções marcadas como opcionais só entram quando ajudam.

```markdown
# NNNN. <Título curto: o problema e a escolha>

- **Status:** proposto | aceito | recusado | substituído por NNNN
- **Data:** AAAA-MM-DD
- **Quem decidiu:** <papel de quem aprovou, não precisa de nome>

## Contexto
<O problema e as forças em jogo, de forma neutra: prazo, custo, quem mantém,
dados, segurança, o que a empresa já usa. Fato com fonte; o resto "a confirmar".>

## Decisão
<Em voz ativa: "Usamos X para Y.">

## Por quê
<2 a 4 linhas ligando a decisão às forças do contexto.>

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| <A, a escolhida> | ... | ... |
| <B> | ... | ... |
| <Ficar como está> | ... | ... |

## Consequências
- <O que fica mais fácil.>
- <O que fica mais difícil ou mais caro.>
- <O que precisa mudar em outro lugar.>

## Como conferir (opcional)
<Como saber que a decisão está sendo seguida: um teste, uma regra no CI, uma revisão.>

## Links (opcional)
<Plano técnico, PR, documentação oficial do serviço.>
```

## Dicas de escrita
- Título como frase curta: "0004. Guardar arquivos dos clientes no armazenamento S3 da conta da empresa".
- Contexto sem defender a escolha; quem lê precisa ver as forças antes da decisão.
- Consequências com o lado ruim também. ADR só com vantagens não convence ninguém.
- Uma página. Se passou, mova o detalhe para um link.

## Substituir um ADR antigo
No ADR antigo, troque só a linha de status:
```markdown
- **Status:** substituído por 0007
```
No novo, cite o antigo em "Opções consideradas" com o motivo da troca.

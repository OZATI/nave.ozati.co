# Formato da entrega

Mesma forma toda vez, para a pessoa saber onde olhar.

## Modelo
```markdown
## <Assunto> — lido em <data>

**Resumo:** <2 a 4 linhas: páginas lidas, itens achados, o que chamou atenção>

| <campo 1> | <campo 2> | ... | fonte | lido_em |
|---|---|---|---|---|
| ... | ... | ... | <URL> | <AAAA-MM-DD HH:MM> |

**Lacunas:** <campo e item que ficaram "não encontrado", e por quê>

**Sites pulados:** <site — motivo (robots.txt, termos, login, bloqueio)>

**O que não conferi:** <ex.: só 3 linhas checadas à mão; preços sem frete; região padrão do site>
```

## Regras do formato
- Uma linha por item; uma coluna por campo pedido, na ordem que a pessoa pediu.
- `fonte` é a URL exata da página, não a home do site.
- `lido_em` com data e hora, no fuso da pessoa.
- Número e moeda como aparecem na página (R$ 1.299,90), sem converter, salvo pedido.
- Campo vazio: `não encontrado`. Campo que a página mostra de forma ambígua: o texto original entre aspas.
- Planilha: as mesmas colunas, em CSV com UTF-8, e o resumo no corpo da mensagem.
- Mais de 50 linhas: entregar o arquivo e mostrar só as 10 primeiras na conversa.

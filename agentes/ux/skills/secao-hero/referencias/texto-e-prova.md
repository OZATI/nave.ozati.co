# Texto do hero: anatomia, prova e teste de 5 segundos

A estrutura (layout) é a embalagem; o texto é o que convence. Um hero bonito com título vago perde para um hero simples com título claro.

## As 6 peças, em ordem de importância
| Peça | Função | Regra prática |
|---|---|---|
| Título (`<h1>`) | Diz o que é e para quem | Benefício ou resultado, não o nome da empresa. Até cerca de 10 palavras. |
| Subtítulo | Diz como, ou tira a dúvida principal | 1 ou 2 frases, até cerca de 25 palavras |
| Botão principal | A próxima ação | Verbo e resultado: "Quero meu orçamento", e não "Saiba mais" |
| Botão secundário | Para quem ainda não está pronto | Visual mais fraco: "Ver como funciona" |
| Prova | Por que acreditar | Logos, nota, número, depoimento curto. Só o que é real e confirmado. |
| Visual | Mostra em vez de dizer | Produto em uso, resultado ou pessoa real |

Os limites de palavras são de prática comum, não regra oficial. O script `conferir_hero.py` só avisa acima de 12 palavras no título.

## Fórmulas de título (escolha 1 e teste)
- **Resultado:** "Sua equipe responde clientes em minutos, não em horas."
- **Para quem + o quê:** "Agentes de IA para pequenas empresas que vivem no WhatsApp."
- **Dor:** "Enquanto você responde um cliente, o outro esfria."
- **Afirmação de marca (só se a marca já é conhecida):** "Sua empresa ganha uma nave."

Exemplos com a NAVE (do próprio site), para mostrar o tom.

## Prova: o que conta e o que não conta
- Conta: número real com fonte, logo de cliente com autorização, nota de avaliação com link, depoimento com nome.
- Não conta: "milhares de clientes" sem número e selos inventados.
- Regra do canal: nunca inventar número ou caso. Se não há prova, deixe o espaço vazio e marque "falta confirmar".

## Teste de 5 segundos
1. Mostre o hero por 5 segundos a 5 pessoas do público (pode ser por chamada de vídeo).
2. Esconda e pergunte: "O que essa empresa faz?", "Para quem é?", "O que você clicaria?".
3. Se 3 das 5 não respondem as duas primeiras, o título falhou. Se não acham o botão, falhou a hierarquia.

Esse teste usa o roteiro curto da skill `teste-com-usuario`.

## Teste de apertar os olhos
Desfoque o print do hero. A ordem do que aparece deve ser: título, botão principal e visual. Se aparecer primeiro um enfeite, um selo ou o menu, refaça o peso visual (skill `hierarquia-de-texto`).

## Teste A/B (quando há tráfego)
- Mude **uma** coisa por vez: título, ou botão, ou estrutura.
- Defina antes a métrica (clique no botão principal, envio do formulário) e o tempo do teste.
- Pouco tráfego não dá resultado confiável. Sem volume, prefira o teste de 5 segundos.
- A ferramenta e o cálculo de amostra são do time de Marketing ou Dados. Não prometer ganho em porcentagem.

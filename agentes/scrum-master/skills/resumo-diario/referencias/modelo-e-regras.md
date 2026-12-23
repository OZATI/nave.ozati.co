# Modelo e regras de escrita

## Modelo
```markdown
**Resumo de <dia da semana>, <AAAA-MM-DD>**
1. Feito: <resultado (#cartão, PR)>
2. Em curso: <resultado (#cartão, dono)>
3. Bloqueado: <o quê (#cartão), desde quando>
4. Quem destrava: <nome ou papel: o que precisa fazer>
5. Foco de hoje: <1 ou 2 itens, ligados à meta do ciclo>
_Fonte: quadro às <hora>. Não conferi: <...>._
```

Mais de um item na mesma linha: separe por ponto e vírgula. Mais de três itens: cite os três mais importantes e "mais N no quadro".

## Linha por linha
| Linha | Boa | Evitar |
|---|---|---|
| Feito | "Paciente já vê os horários livres (#2, PR #6)" | "Terminei a API" (sem resultado, sem fonte) |
| Em curso | "Marcar horário (#3, Backend)" | "Várias coisas em andamento" |
| Bloqueado | "#3 sem o prazo de cancelamento, desde 14/01" | "Problemas com a tarefa 3" |
| Quem destrava | "Gerente da clínica: responder qual o prazo de cancelamento" | "Alguém precisa ver isso" |
| Foco de hoje | "Fechar a revisão do #2 antes de puxar o #4" | "Trabalhar bastante" |

Sem bloqueio: linha 3 "nenhum" e linha 4 "ninguém precisa agir hoje".

## Palavras
- Diga o resultado para quem usa, não a peça técnica.
- Verbo no passado para feito, no gerúndio ou substantivo para em curso.
- Datas em DD/MM no texto e AAAA-MM-DD no título e no arquivo.
- Nada de "deve ficar pronto", "amanhã sai", "está quase": diga o que falta.

## Quando o dia foi ruim
CI quebrado, produção fora, muita coisa travada: o resumo continua com 5 linhas. Coloque o problema na linha 3 e quem está cuidando na linha 4. Detalhe vai num link, não no resumo.

## Guardar
Um arquivo por dia, `docs/resumos/AAAA-MM-DD.md`, com o texto enviado. A retro lê esses arquivos para achar padrões (bloqueios que se repetem, itens parados).

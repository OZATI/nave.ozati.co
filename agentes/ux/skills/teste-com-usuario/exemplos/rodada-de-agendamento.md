# Exemplo: rodada de teste do agendamento

> **Caso fictício.** O aplicativo, os participantes e os resultados foram inventados para mostrar o formato. Não vêm de um teste real.

## Passo 1, perguntas do teste
1. As pessoas conseguem marcar consulta para outra pessoa da família?
2. Entendem que o horário só fica garantido depois de confirmar?

## Passo 2, participantes
5 pessoas que marcaram consulta pelo celular nos últimos 6 meses; fora quem trabalha na área de saúde. Piloto com 1 pessoa de fora do time (não entra no resultado).

## Tarefas
1. "Sua mãe precisa de consulta com dermatologista na semana que vem. Marque para ela." Sucesso: consulta aparece em "Minhas consultas" com o nome dela.
2. "Você não vai poder ir na consulta de amanhã. Resolva isso." Sucesso: consulta remarcada ou cancelada.

## Entrega
## Teste com usuário: agendamento do App Exemplo, rodada 1, 12/12/2026
Participantes: 5 (pacientes que marcam pelo celular) · Formato: remoto, moderado · Conduzido por: pessoa da equipe, com o agente anotando

### Respostas às perguntas do teste
1. Marcar para outra pessoa → 2 de 5 conseguiram sozinhas; as outras não acharam onde trocar o paciente.
2. Horário garantido → 4 de 5 fecharam o app antes de confirmar, achando que já estava marcado.

| # | Problema | Tarefa | Apareceu em | Gravidade | Prova (fala ou cena) | Sugestão |
|---|---|---|---|---|---|---|
| 1 | Tela de resumo parece confirmação final | 1 | 4 de 5 | 4 | P3: "Pronto, marquei." (fechou o app no resumo) | Botão "Confirmar consulta" no resumo e aviso de que ainda não está marcado |
| 2 | Troca de paciente escondida no menu do perfil | 1 | 3 de 5 | 3 | P1 rolou a tela de horários três vezes procurando | Perguntar "Para quem é a consulta?" no primeiro passo |
| 3 | "Remarcar" e "Cancelar" com o mesmo peso e cor | 2 | 1 de 5 | 2 | P5: "Ih, cancelei sem querer?" | Destacar "Remarcar" e pedir confirmação ao cancelar |

**Funcionou bem:** busca por especialidade (5 de 5 sem hesitar).
**Próxima rodada:** testar o resumo novo e a pergunta "Para quem é a consulta?" com outras 5 pessoas.
**O que não conferi:** só Android; nenhum participante usava leitor de tela; tempos de tarefa não analisados.

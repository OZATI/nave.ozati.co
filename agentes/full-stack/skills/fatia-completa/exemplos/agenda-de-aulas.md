# Exemplo: agenda de aulas em fatias

> **Exemplo fictício.** A escola, as pessoas, os comandos e as saídas foram inventados para mostrar a forma. Não vieram de um projeto real.

## Pedido
"A Escola de Música Exemplo quer que a secretaria marque aulas pelo sistema, em vez da planilha."

## Passo 1, história e fatias
**História:** a secretaria quer marcar a aula de um aluno com um professor num horário, para parar de usar a planilha e evitar dois alunos no mesmo horário.

| Fatia | O que a pessoa já consegue | Critério de aceite |
|---|---|---|
| 1 | Marcar uma aula (aluno, professor, dia e hora) e ver na lista do dia | Marco "Ana, prof. Bruno, terça 14h", salvo, e vejo a linha na lista de terça |
| 2 | Ser avisada de horário ocupado | Tento marcar outro aluno com o prof. Bruno na terça 14h e vejo "Horário ocupado" |
| 3 | Desmarcar uma aula | Desmarco a aula da Ana e ela some da lista |
| 4 | Ver a semana do professor | Escolho o prof. Bruno e vejo as aulas da semana |

Ordem aprovada pela pessoa.

## Fatia 1, o que mudou
- Banco: migração cria a tabela `aulas` (skill `migracao`: ida, volta, ida passaram).
- Servidor: `POST /aulas` e `GET /aulas?dia=` (skill `api`: contrato e testes de sem login e de outra escola).
- Tela: formulário "Nova aula" e lista do dia, com carregando, vazio ("Nenhuma aula neste dia") e erro.

## Entrega da fatia 1
**História:** acima.
**Fatia:** 1 de 4, a secretaria marca uma aula e vê na lista do dia.
**Mudou:** banco sim · rota `POST /aulas`, `GET /aulas` · tela "Agenda do dia".
**Teste ponta a ponta:** `npx playwright test agenda` → 1 passed (saída fictícia).
**Suíte inteira:** `npm test` → todos passaram (saída fictícia).
**Prints:** computador e celular, anexos.
**Próxima fatia:** 2, horário ocupado.
**O que não conferi:** Safari; fuso horário diferente do da escola.

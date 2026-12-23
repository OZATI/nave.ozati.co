# Exemplo: plano de agenda online

> **Caso fictício.** A clínica, o sistema e as respostas abaixo foram inventados para mostrar a forma. Nenhum dado vem de cliente real.

## Pedido
"Quero que os pacientes da Clínica Exemplo marquem consulta pelo site, sem ligar."

## Passo 1, resumo confirmado
Pacientes marcam e cancelam consulta pelo site. Fica de fora: pagamento online e lembrete por mensagem. Quem aprova: a gerente da clínica. Data: sem data.

## Passo 2, o que já existe
- Site em Django com cadastro de paciente: `pacientes/`.
- Agenda hoje é planilha; não há tabela de horários.
- Testes: `pytest` roda 40 testes, todos passando (saída mostrada pela pessoa).

## Passo 3, decisões abertas
- ADR 0003 proposto: guardar horários no mesmo banco do site (em vez de um serviço de agenda externo).
- Pergunta para a gerente: quanto tempo antes o paciente pode cancelar?

## Plano
| # | Tarefa (resultado) | Critério de aceite | Depende de | Astronauta | Nível | Risco |
|---|---|---|---|---|---|---|
| 1 | Atendente cadastra os horários livres de um médico | Horário aparece na lista; teste novo passa | nada | Backend | Médio | normal |
| 2 | Paciente logado vê os horários livres de um dia | Só horários livres aparecem; teste passa | 1 | Full stack | Médio | normal |
| 3 | Paciente marca um horário e vê a confirmação | Horário some da lista; dois pacientes não pegam o mesmo | 2 | Backend | Médio | revisão de risco |
| 4 | Paciente cancela dentro do prazo combinado | Horário volta a ficar livre; prazo vem da resposta da gerente | 3 | Full stack | Médio | normal |
| 5 | Telas revisadas para celular e leitor de tela | Checklist do UX sem pendência | 2 | UX | Médio | normal |

```mermaid
flowchart LR
  T1[1 Cadastrar horários] --> T2[2 Ver horários]
  T2 --> T3[3 Marcar]
  T3 --> T4[4 Cancelar]
  T2 --> T5[5 Revisão UX]
```

**Por que a 3 tem revisão de risco:** dois pacientes clicando no mesmo horário ao mesmo tempo pode gerar consulta dobrada.

## O que não conferi
- Não rodei os testes; a contagem veio da pessoa.
- Tamanho de cada tarefa é estimativa, sem medir.
- Prazo de cancelamento ainda sem resposta da gerente.

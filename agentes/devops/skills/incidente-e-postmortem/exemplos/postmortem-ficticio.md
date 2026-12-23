# Exemplo: postmortem de uma queda depois de deploy

> **Caso fictício.** Empresa, serviço, horários e números inventados para mostrar a forma. Nada aqui aconteceu de verdade.

# Postmortem: agendamento fora do ar depois da 2.3.0 (2026-04-22)
Autores: DevOps (IA), registro do incidente | Revisado por: gestora da clínica | Estado: publicado

## Resumo
Das 14h10 às 14h31, pacientes não conseguiram marcar consulta pela agenda online. A versão 2.3.0 mudou o nome de uma variável de ambiente que o servidor não tinha. O Deploy voltou para a 2.2.1 e o agendamento voltou às 14h31.

## Impacto
21 minutos sem agendamento online. Tentativas com erro no log: 37 (contadas no log de acesso). Nenhum dado perdido: a versão não mexia no banco.

## Linha do tempo
| Hora | O que aconteceu |
|---|---|
| 14h08 | Deploy da 2.3.0 (plano aprovado às 14h05) |
| 14h10 | Primeiros erros 500 em /api/agendar (visto depois, no log) |
| 14h22 | Recepção avisa que um paciente ligou sem conseguir marcar |
| 14h23 | Incidente declarado; comando: gestora; operação: Deploy; registro: DevOps (IA) |
| 14h27 | Ok do comando para rollback |
| 14h31 | 2.2.1 no ar; /api/agendar responde 200 |
| 15h00 | Encerrado depois de 30 min de observação |

## Causas que contribuíram
- A 2.3.0 passou a ler `AGENDA_DB_URL` em vez de `DATABASE_URL`; o servidor só tinha a antiga.
- O `.env.example` foi atualizado no PR, mas o plano de deploy não tinha a etapa "conferir variáveis".
- A conferência do deploy olhou só a página inicial, que não usa o banco.

## Detecção
12 minutos entre o início e o aviso, que veio de um paciente. Não havia alerta de erro em /api/agendar.

## O que ajudou
- O plano de deploy tinha a volta escrita; o rollback levou 4 minutos depois do ok.

## O que atrapalhou
- Sem alerta de erro, a detecção dependeu de um cliente.

## Ações
| Ação | Tipo | Dono | Prazo | Tarefa |
|---|---|---|---|---|
| Alerta de taxa de erro em /api/agendar | detectar | DevOps | definido pela gestora | (link) |
| Etapa "comparar variáveis com o .env.example" no modelo de plano | prevenir | Deploy | definido pela gestora | (link) |
| Conferência do deploy inclui a rota de agendamento | detectar | QA | definido pela gestora | (link) |

## O que não conferimos
Quantos pacientes desistiram em vez de ligar.

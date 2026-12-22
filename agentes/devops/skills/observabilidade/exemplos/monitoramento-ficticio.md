# Exemplo: monitoramento de uma agenda online

> **Caso fictício.** Serviço, domínio, metas e datas inventados para mostrar a forma. O domínio `.example` é reservado para exemplo (RFC 2606). As metas abaixo são de mentira: as de verdade saem da conversa com a pessoa do negócio.

## Situação
A agenda-clinica-modelo.example roda numa VPS com Docker Compose. Ninguém monitora. Na semana passada um paciente avisou que não conseguia marcar consulta.

## Passos 1 e 2
- Jornada: marcar consulta (`/api/horarios` e `/api/agendar`).
- Indicador: % de chamadas a `/api/agendar` com sucesso e resposta em até 1 s.
- Meta: combinada com a gestora da clínica em 99% por 30 dias (valor fictício).

## Passo 3, o que existe
| Precisa | Existe? | Escolha |
|---|---|---|
| Logs | Sim, `docker compose logs`, texto solto | Passar a log estruturado em JSON |
| Métricas | Só CPU e memória no painel da VPS | Instrumentar a API com OpenTelemetry |
| Disponibilidade | Não | Monitor externo de `curl` a cada minuto |

## Passos 6 e 7, alertas
```
Nome: agenda fora do ar
Condição: checagem de /api/horarios falha 3 vezes seguidas
Gravidade: avisar agora
Canal: mensagem para o celular de plantão
Responsável: DevOps de plantão; reserva: Tech Lead
Primeiro passo: abrir o painel; se a VPS responde, `docker compose ps` e `docker compose logs --tail 100 api`; se caiu depois de deploy, chamar o Deploy para `rollback`
Painel: (link do painel)
Testado em: 2026-04-10, parando o contêiner da API no ambiente de teste
```

## Entrega
| Jornada | Indicador | Meta | Onde ver | Alerta | Responsável | Testado em |
|---|---|---|---|---|---|---|
| Marcar consulta | sucesso em até 1 s | 99% em 30 dias (fictício) | painel da API | fora do ar; erro acima da meta | DevOps de plantão | 2026-04-10 |
| (infra) | certificado | avisar com antecedência combinada | monitor externo | certificado perto de vencer | DevOps | 2026-04-10 |

Logs: JSON, guardados por 14 dias no servidor (prazo combinado com a gestora).
O que não conferi: alerta de latência sob carga real; só testado com atraso simulado.

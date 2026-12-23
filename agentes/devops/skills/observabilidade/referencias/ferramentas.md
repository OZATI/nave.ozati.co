# Ferramentas por tamanho de projeto

Comece na primeira linha que resolve. A coluna "Se não tiver" segue o AGENTE.md do DevOps.

| Tamanho | Logs | Métricas | Alertas | Se não tiver |
|---|---|---|---|---|
| Site estático ou hospedagem gerenciada | Painel da plataforma | Painel da plataforma | Monitor de disponibilidade da plataforma ou de um serviço externo | `curl` agendado e alerta por e-mail |
| Um servidor (VPS) com Docker | `docker compose logs`, journald | Métricas do provedor da VPS | Monitor externo de disponibilidade | `curl` agendado e alerta por e-mail |
| Vários serviços | Logs centralizados numa ferramenta só | Coleta com OpenTelemetry para a ferramenta escolhida | Regras de alerta na mesma ferramenta | Conversar com o Tech Lead antes de montar |

## OpenTelemetry em uma frase
Projeto aberto da CNCF que padroniza como o código gera e envia traces, métricas e logs. Instrumentar com ele evita ficar preso a uma ferramenta: troca-se o destino sem mexer no código.

## Antes de escolher ferramenta paga
- Ver se a hospedagem atual já entrega o que falta.
- Ver o preço na página oficial do fornecedor, com data, e levar a quem paga.
- Conferir onde os dados ficam guardados e por quanto tempo (logs podem ter dado pessoal; LGPD).

## Monitor de `curl` agendado (o mínimo)
Um agendador (cron do servidor, esteira agendada ou rotina da plataforma de agentes) roda, de tempos em tempos:
```
curl -s -o /dev/null -w '%{http_code} %{time_total}\n' --max-time 10 https://<domínio>/<rota-da-jornada>
```
e manda mensagem ao responsável quando o código não é 200 ou o tempo passa do combinado em checagens seguidas. Rode de um lugar fora do servidor monitorado: se o servidor cai, o monitor dentro dele cai junto.

## Fontes
- [OpenTelemetry, o que é](https://opentelemetry.io/docs/what-is-opentelemetry/)
- [Docker Compose](https://docs.docker.com/compose/)

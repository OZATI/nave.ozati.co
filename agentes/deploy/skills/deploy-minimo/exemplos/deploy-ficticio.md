# Exemplo: deploy de um site com Docker Compose

> **Caso fictício.** Projeto, domínio, versões e horários inventados para mostrar a forma. O domínio `.example` é reservado para exemplo (RFC 2606).

## Pedido
"O QA aprovou a 2.3.0 da agenda-clinica-modelo.example. Pode subir hoje à tarde." (dito pela responsável do projeto)

## Passos 1 e 2
- Versão: tag `v2.3.0`. QA: aprovado na tarefa da versão. Liberado pela responsável do projeto às 14h.
- Ficha de stack: Python / FastAPI, Dockerfile e `compose.yaml`, servidor próprio.

## Passo 3, plano
```markdown
## Plano de deploy: agenda-clinica 2.3.0
Hoje no ar: imagem agenda:2.2.1 (visto com `docker compose images`)
Ida:
1. Trocar AGENDA_VERSAO=2.2.1 por 2.3.0 no arquivo de variáveis do servidor (fora do repositório)
2. docker compose pull
3. docker compose up -d
Conferência: curl -sI no domínio; /api/version mostra 2.3.0; abrir a tela de horários livres
Volta: AGENDA_VERSAO=2.2.1, docker compose up -d, conferir de novo
Dados: versão sem migração de banco (conferido no PR)
Quem acompanha: responsável do projeto
```
Resposta da pessoa: "ok, pode ir" (14h05).

## Passos 5 e 6
```
$ docker compose up -d
... Container agenda-app  Started
$ curl -sI https://agenda-clinica-modelo.example/
HTTP/2 200
$ curl -s https://agenda-clinica-modelo.example/api/version
{"versao":"2.3.0"}
```
Tela de horários livres abriu e listou horários. Nenhum agendamento real foi criado.

## Entrega
```
Deploy de agenda-clinica v2.3.0 em servidor próprio (Docker Compose): feito
Aprovado por: QA na tarefa da versão | liberado pela responsável do projeto, 14h05
Comandos rodados: docker compose pull; docker compose up -d
Prova: HTTP/2 200 na página inicial; /api/version = 2.3.0
Volta pronta: AGENDA_VERSAO=2.2.1 e docker compose up -d
O que não conferi: agendamento até o fim (criaria consulta real); log depois dos primeiros minutos
```

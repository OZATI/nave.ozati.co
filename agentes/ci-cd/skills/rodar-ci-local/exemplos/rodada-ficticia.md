# Exemplo: rodada local antes de enviar o pipeline

> **Exemplo fictício.** O projeto "agenda-exemplo", as versões, as saídas e os links abaixo são inventados para mostrar a forma. Não são saída real do act.

## Passo 1
- `docker info`: responde.
- `act --version`: responde (versão anotada).

## Passo 2
```
$ act -l pull_request
Stage  Job ID  Job name  Workflow name  Events
0      testes  testes    CI             pull_request,push
```
Bate com o `ci.yml` (um job, `testes`).

## Passo 3
`.secrets` criado com valor de teste; `git check-ignore .secrets` devolve `.secrets`.

## Passos 4 e 5
`act pull_request -j testes --secret-file .secrets`:
- `npm ci`: passou.
- `npm run lint`: passou.
- `npm test`: falhou em `datas.test.js` (fuso horário do contêiner diferente do computador). Causa: do projeto. Anotado para o astronauta do código.

## Entrega
```
Onde: act com Docker
Evento: pull_request · jobs: testes
Local: testes falhou em datas.test.js (fuso horário)
Nuvem: (link da rodada) · falhou no mesmo teste
Diferenças: concurrency e timeout-minutes não imitados pelo act
O que não conferi: permissões do token (act ignora)
```

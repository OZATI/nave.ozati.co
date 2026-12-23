---
name: pipeline-minimo
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Cria o primeiro arquivo de CI de um projeto, com instalar, build e testes rodando sozinhos a cada mudança. Use quando o projeto não tem CI, quando o CI existe mas ninguém confia nele, ou quando o time pede "testar a cada PR".
---

# Pipeline mínimo

Um robô que, a cada mudança enviada, instala o projeto, monta e roda os testes, e avisa se algo quebrou. A palavra que guia esta skill é **menor**: o menor pipeline que já dá confiança, que roda rápido e que o time entende lendo uma vez.

## Quando usar
- Projeto sem nenhum arquivo de CI (`.github/workflows/` vazio, sem `.gitlab-ci.yml`).
- CI que existe, mas vive vermelho ou foi desligado, e precisa recomeçar do básico.
- Antes de ligar `teste-como-usuario`, `comentario-vira-pr` ou `release-automatico`: todas pressupõem um CI verde.

Não é esta skill: estrutura do repositório, proteção da `main` e modelos de issue e PR ficam em [github-estrutura](../../../../skills/github-estrutura/SKILL.md). Deploy em ambiente é do astronauta Deploy.

## Regras
- Comece pelo CI que o projeto já usa; sem nenhum, use GitHub Actions.
- Use os comandos que o próprio projeto já declara (`package.json`, `Makefile`, `pyproject.toml`, README). O pipeline chama esses comandos; não reinventa.
- Dê ao token do CI só leitura (`permissions: contents: read`) e suba a permissão só no job que precisar.
- Rode em todo PR e em todo envio para a `main`.
- Cancele a rodada antiga quando chegar um envio novo na mesma branch, para economizar minutos.
- Guarde segredos nos *secrets* do CI; o arquivo de pipeline só cita o nome.
- Teste o arquivo no computador com `rodar-ci-local` antes do primeiro envio.
- Entregue por branch e PR; quem aprova o merge é uma pessoa.

## Passo a passo
1. **Ler o projeto.** Achar a linguagem, o gerenciador de pacotes, a versão da linguagem e os comandos de instalar, lint, build e teste. Procurar com busca (`ls`, `grep`) em vez de ler tudo.
   **Pronto quando:** há uma lista com os 4 comandos (ou "não existe" ao lado de cada um) e de onde cada um veio.
2. **Rodar os comandos no terminal.** Executar a lista do passo 1 numa cópia limpa do projeto.
   **Pronto quando:** cada comando passou ou a falha está anotada com a saída real. Comando que falha aqui não entra no pipeline até ser corrigido ou combinado com a pessoa.
3. **Escolher a plataforma de CI.** Ver se já existe arquivo de CI ou se o código está no GitLab. Abrir a referência certa: [github-actions.md](referencias/github-actions.md) ou [gitlab-ci.md](referencias/gitlab-ci.md).
   **Pronto quando:** a plataforma está escolhida e o motivo cabe em uma linha.
4. **Escrever o arquivo.** No GitHub, partir do modelo compartilhado [ci.yml](../../../../skills/github-estrutura/modelos/workflows/ci.yml) e trocar só a parte da stack. No GitLab, partir de [modelos/gitlab-ci.yml](modelos/gitlab-ci.yml). Manter: gatilho em PR e `main`, permissão de leitura, cache do gerenciador de pacotes, cancelamento de rodada antiga.
   **Pronto quando:** o arquivo tem só os passos da lista do passo 1 que passaram no passo 2, e nenhum valor secreto escrito.
5. **Conferir no computador.** Seguir a skill `rodar-ci-local`.
   **Pronto quando:** o job rodou localmente até o fim, ou a diferença entre local e nuvem está anotada.
6. **Abrir o PR.** Branch `ci/pipeline-minimo`, commit `ci: adiciona pipeline mínimo`, PR com o que o pipeline faz, quanto tempo levou e o que ficou de fora.
   **Pronto quando:** o PR está aberto e o CI rodou nele de verdade, com o link da rodada no texto do PR.
7. **Pedir que o CI vire portão.** Preparar para a pessoa dona do repositório a lista para exigir o check do CI na `main` (ver [protecao-e-seguranca.md](../../../../skills/github-estrutura/referencias/protecao-e-seguranca.md) da skill github-estrutura). O agente não muda a regra sozinho.
   **Pronto quando:** a pessoa dona confirmou que o check é obrigatório ou anotou por que ainda não.

## Entrega
```
Pipeline mínimo: <plataforma>, arquivo <caminho>
Passos: instalar, lint, build, teste (marcar os que existem)
Primeira rodada: <link> · <passou/falhou> · <duração real>
Ficou de fora: <ex.: teste como usuário, deploy>
O que não conferi: <ex.: rodada em Windows; cache na segunda rodada>
```
Número de minutos e duração vêm da rodada real. Sem rodada, escrever "não rodei".

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/github-actions.md](referencias/github-actions.md) | Passo 4, projeto no GitHub |
| [referencias/gitlab-ci.md](referencias/gitlab-ci.md) | Passo 4, projeto no GitLab |
| [modelos/gitlab-ci.yml](modelos/gitlab-ci.yml) | Passo 4, ponto de partida no GitLab |
| [exemplos/projeto-node-ficticio.md](exemplos/projeto-node-ficticio.md) | Para ver o passo 1 e a entrega preenchidos |
| [github-estrutura](../../../../skills/github-estrutura/SKILL.md) | Modelo `ci.yml` e proteção da `main` |

## Fora do escopo
- Deploy, ambientes de prévia e infraestrutura (Deploy e DevOps).
- Matriz grande de versões e sistemas: começa com uma combinação; outras entram quando uma falha real pedir.
- Testes como usuário: skill `teste-como-usuario`.
- Versão e notas: skill `release-automatico`.
- Corrigir os testes do projeto: o pipeline mostra a falha; quem corrige é o astronauta do código.

## Fontes
- Sintaxe de workflow do GitHub Actions: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- Concorrência (cancelar rodada antiga): https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Cache de dependências: https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
- Uso seguro do Actions (permissão mínima, fixar versão): https://docs.github.com/en/actions/reference/security/secure-use
- Referência do `.gitlab-ci.yml`: https://docs.gitlab.com/ci/yaml/
- CI Lint do GitLab: https://docs.gitlab.com/ci/yaml/lint/
- Livros: *Continuous Integration* (Duvall, Matyas, Glover, 2007) e *Continuous Delivery* (Humble, Farley, 2010), em `../../AGENTE.md`.
- Formato inspirado nas skills de Matt Pocock, https://github.com/mattpocock/skills (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 7 passos com critério de pronto, referências para GitHub Actions e GitLab CI, modelo GitLab e exemplo fictício |

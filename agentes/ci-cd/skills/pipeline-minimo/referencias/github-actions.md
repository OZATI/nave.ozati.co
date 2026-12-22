# Pipeline mínimo no GitHub Actions

Páginas conferidas em 12/12/2026 na documentação oficial do GitHub (links no fim).

## Ponto de partida
O modelo é o da skill compartilhada: `skills/github-estrutura/modelos/workflows/ci.yml` (na raiz do repositório da NAVE). Ele já traz gatilho em PR e `main`, `permissions: contents: read` e os passos de Node. Copie para `.github/workflows/ci.yml` do projeto e troque só o bloco da stack.

## O que acrescentar ao modelo
Cancelar a rodada antiga quando chega um envio novo na mesma branch:

```yaml
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true
```

Limitar o tempo do job, para um teste travado não gastar minutos à toa (valor a combinar com o time; anote o tempo real da primeira rodada antes de escolher):

```yaml
jobs:
  testes:
    timeout-minutes: 15
```

## Trocar a stack
| Stack | Ação de preparo | Onde achar os comandos |
|---|---|---|
| Node | `actions/setup-node` com `cache: npm` (ou `pnpm`, `yarn`) | `scripts` do `package.json` |
| Python | `actions/setup-python` com `cache: pip` | `pyproject.toml`, `Makefile`, README |
| Go | `actions/setup-go` | `go.mod`, `Makefile` |
| Java | `actions/setup-java` com `cache: maven` ou `gradle` | `pom.xml`, `build.gradle` |

Confira as entradas de cada ação no README dela antes de usar; elas mudam entre versões maiores.

## Segurança
- Permissão do token no mínimo; suba só no job que precisa escrever.
- Em projeto sensível, fixe as ações pelo SHA completo do commit, conferindo que o SHA é do repositório da ação e não de um fork.
- Evite `pull_request_target`; se for preciso, nunca faça checkout do código do PR nesse job.
- Valor vindo de título de PR, branch ou comentário é entrada não confiável: passe por variável de ambiente, não direto dentro do `run:`.

## Como saber que deu certo
- A aba Actions mostra a rodada no PR com o nome do workflow.
- O check aparece no PR e fica verde.
- Uma segunda rodada usa o cache (a etapa de instalar fica mais curta; anote o tempo real).

## Fontes
- Sintaxe de workflow: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- Concorrência: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency
- Cache de dependências: https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching
- Uso seguro: https://docs.github.com/en/actions/reference/security/secure-use

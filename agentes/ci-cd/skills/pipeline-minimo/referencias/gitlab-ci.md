# Pipeline mínimo no GitLab CI

Páginas conferidas em 12/12/2026 na documentação oficial do GitLab (links no fim).

## Onde fica
Um arquivo `.gitlab-ci.yml` na raiz do repositório. O modelo desta skill está em `modelos/gitlab-ci.yml`.

## Palavras que importam
| Palavra | O que faz |
|---|---|
| `stages` | Ordem das etapas. Jobs da mesma etapa rodam em paralelo; a próxima etapa começa quando a anterior passa |
| `image` | Imagem Docker em que o job roda |
| `script` | Comandos do terminal que o runner executa |
| `cache` | Pastas guardadas entre rodadas (só caminhos dentro do projeto) |
| `artifacts` | Arquivos guardados no fim do job (relatório de teste, build) |
| `rules` | Decide se um job entra no pipeline |
| `workflow: rules` | Decide se o pipeline inteiro é criado; usado para rodar em merge request e na branch padrão |

## Conferir antes de enviar
- **CI Lint:** no projeto, Editor de pipeline, aba *Validate*. Confere sintaxe e lógica e pode simular a criação do pipeline (simula um envio para a branch padrão; precisa de permissão para criar pipeline nela).
- Também dá para validar pelo `glab`, pela extensão do VS Code ou pela API de lint.
- Não há equivalente oficial ao `act` para GitLab; para rodar no computador, execute os mesmos comandos do `script` no terminal (skill `rodar-ci-local`).

## Segredos
Variáveis de CI/CD do projeto, marcadas como protegidas e mascaradas quando forem segredo. O arquivo só cita `$NOME_DA_VARIAVEL`.

## Fontes
- Referência do `.gitlab-ci.yml`: https://docs.gitlab.com/ci/yaml/
- CI Lint: https://docs.gitlab.com/ci/yaml/lint/
- Editor de pipeline: https://docs.gitlab.com/ci/pipeline_editor/

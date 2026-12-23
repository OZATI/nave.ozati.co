# Sem act: GitLab, outro CI ou computador sem Docker

Quando o act não serve, o espelho fica em duas partes: validar o arquivo com a ferramenta oficial do CI e rodar os mesmos comandos no terminal. Páginas conferidas em 12/12/2026.

## 1. Validar o arquivo
| CI | Como validar |
|---|---|
| GitLab | CI Lint: no projeto, Editor de pipeline, aba *Validate*, "Lint CI/CD sample". Confere sintaxe e lógica e pode simular a criação do pipeline, pegando erro de `needs` e `rules`. A simulação trata a rodada como envio para a branch padrão e pede permissão para criar pipeline nela. Também pelo `glab`, extensão do VS Code ou API. |
| GitHub Actions sem Docker | Não há validador local oficial; a aba Actions mostra erro de sintaxe ao enviar. Envie numa branch de teste, nunca direto na `main`. |
| Outro | Procure na documentação oficial do CI um "lint" ou "validate" do arquivo. |

## 2. Rodar os comandos no terminal
1. Abrir o arquivo de CI e copiar, em ordem, os comandos de cada job (`run:` no GitHub, `script:` no GitLab).
2. Usar a mesma versão da linguagem que o arquivo pede (`node-version`, `image: node:22` etc.).
3. Começar de uma cópia limpa: apagar `node_modules`, `.venv` ou a pasta de build antes, como a nuvem faz.
4. Rodar cada comando e anotar a saída.

## Diferenças que ficam
- Sistema e versões do computador podem ser diferentes do runner.
- Variáveis que o CI cria sozinho (como `CI=true`) não existem no terminal; defina as que o projeto usa.
- Serviços auxiliares (banco, fila) que o CI sobe precisam ser ligados à mão.

## Fontes
- CI Lint do GitLab: https://docs.gitlab.com/ci/yaml/lint/
- Editor de pipeline do GitLab: https://docs.gitlab.com/ci/pipeline_editor/
- Referência do `.gitlab-ci.yml`: https://docs.gitlab.com/ci/yaml/
- Sintaxe de workflow do GitHub Actions: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax

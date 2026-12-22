# Comandos por stack

O comando certo é o do projeto. Esta tabela serve para reconhecer o que você encontrar e para pedir o relatório JUnit XML, que o script `resumir-junit.py` lê.

## Onde procurar o comando
1. Workflow do CI em `.github/workflows/*.yml`: o passo que roda os testes é a referência para aprovar.
2. `package.json`, seção `scripts` (`test`, `test:unit`, `test:e2e`).
3. `pyproject.toml`, `setup.cfg`, `tox.ini` ou `noxfile.py`.
4. `Makefile` (alvos `test`, `check`).
5. `README` ou `CONTRIBUTING`.

## Python, pytest
| Para | Comando | Fonte |
|---|---|---|
| Rodar tudo | `pytest` (ou o do projeto) | |
| Relatório JUnit XML | `pytest --junit-xml=relatorio-pytest.xml` | [Managing pytest's output](https://docs.pytest.org/en/stable/how-to/output.html) |
| Rodar de novo só as que falharam | `pytest --lf` (`--last-failed`) | [Cache](https://docs.pytest.org/en/stable/how-to/cache.html) |
| Parar na primeira falha (investigar) | `pytest -x` ou `pytest --maxfail=2` | [Handling test failures](https://docs.pytest.org/en/stable/how-to/failures.html) |

Códigos de saída do pytest ([Exit codes](https://docs.pytest.org/en/stable/reference/exit-codes.html)):
| Código | Significa |
|---|---|
| 0 | Todos coletados e passaram |
| 1 | Rodaram e algum falhou |
| 2 | Interrompido pela pessoa |
| 3 | Erro interno |
| 4 | Erro de uso da linha de comando (inclui plugin não achado ou `conftest.py` que não importa) |
| 5 | Nenhum teste coletado |

Código 5 também é reprovado: a bateria não rodou nada.

## JavaScript e TypeScript
| Ferramenta | Rodar no modo CI | Relatório JUnit XML | Fonte |
|---|---|---|---|
| Jest | `npx jest --ci` | Com o pacote jest-junit: `npx jest --ci --reporters=default --reporters=jest-junit` (arquivo `junit.xml` por padrão; pasta em `JEST_JUNIT_OUTPUT_DIR`) | [Jest CLI](https://jestjs.io/docs/cli), [jest-junit](https://github.com/jest-community/jest-junit) |
| Vitest | `npx vitest run` | `--reporter=junit` com `--outputFile` | [Vitest, Reporters](https://vitest.dev/guide/reporters) |
| Playwright | `npx playwright test` | `npx playwright test --reporter=junit`, com o arquivo em `PLAYWRIGHT_JUNIT_OUTPUT_NAME` | [Playwright, Reporters](https://playwright.dev/docs/test-reporters) |

Jest também tem `--json` com `--outputFile` para relatório em JSON e `--bail` para parar cedo ao investigar.

## Outras stacks
Procure na documentação oficial da ferramenta a opção de relatório JUnit XML; é um formato comum entre ferramentas de teste e sistemas de CI. Sem ela, monte a tabela a partir da última linha da saída de texto.

## Ambiente
- Variáveis de ambiente de teste vêm do `.env.example`, do workflow do CI ou da pessoa. Nunca as de produção.
- Bateria que precisa de banco ou serviço: subir como o projeto manda (contêiner, `docker compose`, serviço do CI).

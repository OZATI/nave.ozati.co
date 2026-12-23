# Sinais por arquivo

O que cada arquivo diz sobre o projeto. Use quando o script não decidir sozinho (passo 3). A regra continua: conclusão só com arquivo que prove.

## Linguagem e framework
| Arquivo | O que indica | Onde olhar dentro dele |
|---|---|---|
| `package.json` | Node.js (site com build, servidor ou os dois) | `dependencies` e `devDependencies` dizem o framework; `scripts` traz build e start; `engines.node` traz a versão |
| `package-lock.json`, `pnpm-lock.yaml`, `yarn.lock`, `bun.lock` | Qual gerenciador instalar e usar | Só o nome do arquivo; use o mesmo gerenciador no deploy |
| `.nvmrc`, `.node-version` | Versão do Node | A primeira linha |
| `requirements.txt` | Python com pip | Nomes dos pacotes: `django`, `flask`, `fastapi`, `gunicorn`, `uvicorn` |
| `pyproject.toml` | Python com ferramenta moderna (pip, uv, Poetry, Hatch) | Seção `[project]` e `dependencies` |
| `Pipfile` | Python com Pipenv | Seção `[packages]` |
| `manage.py` | Django | Só existir já indica |
| `.python-version`, `runtime.txt` | Versão do Python | A primeira linha |
| `composer.json` | PHP | `require`: `laravel/framework`, `symfony/framework-bundle` |
| `wp-config.php`, `wp-content/` | WordPress | Só existir já indica; `wp-config.php` tem senha do banco, não abrir |
| `Gemfile` | Ruby (Rails se tiver `gem "rails"`) | Lista de gems |
| `go.mod` | Go | Linha `go 1.x` traz a versão |
| `pom.xml`, `build.gradle` | Java ou outra linguagem da JVM | Plugins de empacotamento |
| `index.html` sem nenhum dos acima | Site estático: só copiar arquivos | Pasta onde ele está (`/`, `public/`, `dist/`) |

## Empacotamento e hospedagem
| Arquivo | O que indica |
|---|---|
| `Dockerfile` | O projeto já sabe virar imagem; o deploy pode ser "subir a imagem" |
| `compose.yaml` ou `docker-compose.yml` | Mais de um serviço (app, banco, fila) rodando junto |
| `vercel.json` | Projeto preparado para a Vercel |
| `netlify.toml` | Projeto preparado para a Netlify; traz comando de build e pasta publicada |
| `.hostinger/` | Pasta já ligada a um site pela CLI `hostinger` |
| `Procfile` | Comando de start no estilo Heroku (várias plataformas leem) |
| `fly.toml`, `render.yaml` | Projeto preparado para Fly.io ou Render |
| `.github/workflows/*.yml` | Já existe esteira; leia se ela faz deploy antes de fazer à mão |
| `*.tf`, `*.tofu` | Infraestrutura como código; mudança aqui é com o DevOps |

## Casos que pedem pergunta
- **Duas stacks na raiz** (ex.: `package.json` e `requirements.txt`): pode ser só ferramenta de apoio. Pergunte qual vai ao ar.
- **Nada na raiz, projetos em subpastas** (monorepo): pergunte qual subpasta; rode o script nela.
- **Framework sem script de build**: escreva "não definido no projeto" e pergunte; não invente `npm run build`.
- **Dockerfile e hospedagem gerenciada ao mesmo tempo**: pergunte qual caminho o cliente usa hoje.
- **`.env` na pasta**: confira se está no `.gitignore`. Se não estiver, avise a pessoa antes de seguir; segredo no repositório é caso para trocar a chave.

## Fontes
- [package.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/), [requirements.txt](https://pip.pypa.io/en/stable/reference/requirements-file-format/), [pyproject.toml](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/), [composer.json](https://getcomposer.org/doc/04-schema.md), [Dockerfile](https://docs.docker.com/reference/dockerfile/)

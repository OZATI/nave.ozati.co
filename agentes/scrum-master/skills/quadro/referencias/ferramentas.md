# Ferramentas de quadro

Use a ferramenta registrada no onboarding. Conector, API ou linha de comando primeiro; navegador só para conferir a tela. Comandos de cada ferramenta mudam com as versões: confira a documentação oficial antes de rodar.

## Qual usar
| Ferramenta | Como ler | Como mudar | Documentação |
|---|---|---|---|
| GitHub Projects | `gh project item-list <número> --owner <dono> --format json` | `gh project item-edit <número> --owner <dono> --url <link da issue ou PR> --field "Status" --value "<opção>"` | [gh project](https://cli.github.com/manual/gh_project), [GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects) |
| Jira | Conector da plataforma ou API da conta da empresa | Mesmo caminho; transição de status segue o fluxo configurado no Jira | [Jira Cloud](https://support.atlassian.com/jira-software-cloud/) |
| Trello | Conector da plataforma | Mover o cartão de lista | [Guia do Trello](https://trello.com/guide) |
| Linear | Conector da plataforma | Mudar o status da issue | Documentação oficial do Linear (não conferida nesta versão) |
| Nenhuma | Ler `docs/quadro.md` | Editar o arquivo numa branch e abrir PR | Modelo em [estados-e-regras.md](estados-e-regras.md) |

## GitHub Projects, detalhes
- O `gh` precisa do escopo `project`. Confira com `gh auth status`; para adicionar, a pessoa roda `gh auth refresh -s project`.
- Os nomes das opções do campo Status são os do projeto. Veja com `gh project field-list <número> --owner <dono>` e mapeie para as quatro colunas da NAVE (por exemplo, a opção que quer dizer "em andamento" vira "fazendo").
- Para filtrar o que não terminou, `gh project item-list` aceita `--query`; confira a sintaxe na página do comando.

## Mapear colunas de outra ferramenta
Se o quadro já existe com outros nomes, não renomeie sem combinar. Anote a correspondência em `docs/nave/config.md`:

| Coluna da NAVE | Nome na ferramenta |
|---|---|
| a fazer | <ex.: To do, Backlog pronto> |
| fazendo | <ex.: In progress> |
| revisão | <ex.: In review> |
| feito | <ex.: Done> |

## Permissão
- Ler o quadro: sempre pode.
- Mover cartão com prova: só se a pessoa autorizou no onboarding.
- Criar, apagar ou arquivar cartões em lote, mudar colunas ou automações: pede ok antes, toda vez.

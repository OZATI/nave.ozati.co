---
name: rodar-ci-local
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Roda a esteira de testes do projeto no próprio computador, antes de enviar, para achar o erro sem gastar minutos de CI nem esperar a nuvem. Use quando for mudar um arquivo de CI, quando o CI falha e no computador passa, ou antes do primeiro envio de um pipeline novo.
---

# Rodar o CI no computador

Em vez de enviar a mudança e esperar a nuvem dizer se quebrou, o computador da pessoa roda os mesmos passos da esteira e mostra o resultado em minutos. A palavra que guia esta skill é **espelho**: a rodada local imita a da nuvem o mais perto possível, e toda diferença entre as duas fica anotada.

## Quando usar
- Antes de enviar qualquer mudança em `.github/workflows/` ou `.gitlab-ci.yml`.
- O CI falha e no computador "funciona": para achar a diferença.
- Passo 5 da skill `pipeline-minimo`.

Não é esta skill: rodar só os testes do projeto (é `npm test` ou o comando do projeto, sem esteira) nem consertar o teste que falhou (astronauta do código).

## Regras
- GitHub Actions: use act (MIT). GitLab ou outro CI: rode os mesmos comandos do `script` no terminal e valide o arquivo com a ferramenta oficial (CI Lint).
- Rode o evento que importa (`pull_request` na maioria dos casos), não só o padrão.
- Segredos entram por arquivo local fora do Git (`.secrets` no `.gitignore`) ou por variável de ambiente, nunca na linha de comando que fica no histórico.
- Use valores de teste nos segredos locais; chave de produção não entra no computador para isso.
- Anote o que o act não imita (lista em [act.md](referencias/act.md)); passou no computador não garante que passa na nuvem.
- Mostre a saída real; sem rodada, diga "não rodei".

## Passo a passo
1. **Preparar o computador.** Conferir se o Docker está rodando (act precisa dele) e se o act está instalado (`act --version`). Instalação no guia oficial.
   **Pronto quando:** `docker info` e `act --version` respondem sem erro, ou está anotado que a máquina não tem Docker e o caminho será o de [sem-act.md](referencias/sem-act.md).
2. **Listar o que existe.** `act -l pull_request` mostra os jobs que esse evento dispara.
   **Pronto quando:** a lista de jobs bate com os nomes do arquivo de workflow.
3. **Preparar segredos e variáveis.** Criar `.secrets` e, se preciso, `.vars` com valores de teste; conferir que estão no `.gitignore`.
   **Pronto quando:** `git check-ignore .secrets` devolve o nome do arquivo e nenhum valor real está nele.
4. **Rodar um job.** `act pull_request -j <job> --secret-file .secrets` começando pelo job mais rápido.
   **Pronto quando:** o job terminou com sucesso, ou a falha está anotada com a linha real da saída.
5. **Rodar o evento inteiro.** `act pull_request --secret-file .secrets`.
   **Pronto quando:** todos os jobs terminaram; cada falha tem a causa anotada como "do projeto" ou "diferença do act".
6. **Comparar com a nuvem.** Enviar para a branch e olhar a rodada real.
   **Pronto quando:** a rodada da nuvem terminou e cada diferença entre local e nuvem está na entrega.

## Entrega
```
Onde: <act x.y.z com Docker / comandos no terminal>
Evento: pull_request · jobs: <lista>
Local: <job: passou/falhou, linha da falha>
Nuvem: <link da rodada> · <passou/falhou>
Diferenças: <ex.: cache não imitado; runner macOS não roda no act>
O que não conferi: <ex.: job de iOS; artefatos>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/act.md](referencias/act.md) | GitHub Actions: comandos do act e o que ele não imita |
| [referencias/sem-act.md](referencias/sem-act.md) | GitLab, outro CI ou computador sem Docker |
| [exemplos/rodada-ficticia.md](exemplos/rodada-ficticia.md) | Para ver uma rodada e a entrega no formato certo |
| [github-estrutura](../../../../skills/github-estrutura/SKILL.md) | Modelo `ci.yml` que costuma ser rodado aqui |

## Fora do escopo
- Instalar Docker ou mudar configuração do sistema da pessoa sem pedir.
- Imitar runner macOS ou Windows: act roda em contêiner Linux; job desses sistemas vai para a nuvem.
- Rodar deploy ou publicação a partir do computador.
- Substituir o CI na nuvem: a rodada local adianta, a da nuvem decide.

## Fontes
- act (MIT): https://github.com/nektos/act
- Guia de uso do act: https://nektosact.com/usage/index.html
- O que o act não suporta: https://nektosact.com/not_supported.html
- CI Lint do GitLab: https://docs.gitlab.com/ci/yaml/lint/
- Sintaxe de workflow do GitHub Actions: https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax
- Livro: *Modern Software Engineering* (Farley, 2021), feedback rápido em passos pequenos, em `../../AGENTE.md`.
- Formato inspirado nas skills de Matt Pocock, https://github.com/mattpocock/skills (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 6 passos com critério de pronto, act para GitHub Actions, caminho sem act, exemplo fictício |

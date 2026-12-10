---
name: configurar-nave
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Prepara o projeto de uma pessoa para os astronautas da NAVE. Explora o repositório e a plataforma de agentes, faz uma pergunta por vez e grava a configuração local que as outras skills leem (onde ficam as tarefas, glossário, decisões, comandos de teste, idioma, skills instaladas). Use na primeira vez que instalar um astronauta num projeto, quando mudar de plataforma de agente, ou quando uma skill disser que falta configuração.
---

# Configurar a NAVE no seu projeto

Skill de **setup**: roda uma vez por projeto, antes das outras. A palavra que guia é *perguntar depois de olhar*: primeiro o agente descobre sozinho tudo o que o projeto já diz, depois pergunta só o que falta, uma coisa por vez.

Inspirada na skill [setup-matt-pocock-skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/setup-matt-pocock-skills) de Matt Pocock (MIT); o texto e o formato aqui são da NAVE.

## Quando usar
- Primeira instalação de qualquer astronauta num projeto.
- Mudou a plataforma de agente (Claude Code, Codex, Cursor, OpenBot, outra).
- Uma skill avisou "falta `docs/nave/config.md`" ou achou um dado desatualizado.

Para rever só os modelos de IA e o gasto, use `economia-de-tokens`.

## Regras
- Olhar antes de perguntar: o que está no repositório não vira pergunta.
- Uma pergunta por vez, com a sugestão do agente já preenchida para a pessoa só confirmar.
- Gravar só o que a pessoa confirmou. Dado que ela não sabe fica como `a confirmar`.
- Guardar tudo num arquivo só, `docs/nave/config.md`, para cada dado morar em um lugar.
- Segredo (token, senha, chave) nunca entra no arquivo: anotar só **onde** ele fica (cofre, *secrets* do GitHub, variável de ambiente).
- Mudança no repositório vai por branch e PR, como qualquer outra.

## Passo a passo
1. **Explorar o projeto.** Ler README, CONTRIBUTING, arquivos de pacote (`package.json`, `pyproject.toml`, `requirements.txt`, `angular.json`, `pubspec.yaml`), `.github/`, pastas `docs/`, `adr/`, `CLAUDE.md` ou `AGENTS.md`, e o `git remote`. Seguir a lista de [o-que-procurar.md](referencias/o-que-procurar.md).
   **Pronto quando:** existe um rascunho do `config.md` com cada campo marcado *achado* (com o arquivo de origem) ou *falta*.
2. **Descobrir a plataforma de agente.** Ver qual plataforma roda a skill e onde ela lê instruções e skills (tabela em [plataformas.md](referencias/plataformas.md)).
   **Pronto quando:** o campo `plataforma` e a pasta de skills estão preenchidos.
3. **Perguntar o que falta, uma coisa por vez.** Seguir a ordem de [perguntas.md](referencias/perguntas.md). Mostrar a sugestão e esperar a resposta antes da próxima.
   **Pronto quando:** cada campo está preenchido ou marcado `a confirmar` pela pessoa.
4. **Mostrar o arquivo inteiro.** Exibir o `config.md` montado a partir de [config.md](modelos/config.md) e pedir confirmação.
   **Pronto quando:** a pessoa aprovou o arquivo ou pediu ajustes que já foram feitos.
5. **Gravar e ligar.** Criar a branch `chore/configurar-nave`, gravar `docs/nave/config.md` e acrescentar uma linha no arquivo de instruções da plataforma apontando para ele.
   **Pronto quando:** o PR está aberto com os dois arquivos e nenhum segredo aparece no diff.
6. **Conferir com uma skill.** Pedir a um astronauta instalado uma tarefa pequena que use a configuração (por exemplo, listar as tarefas abertas no lugar indicado).
   **Pronto quando:** a tarefa leu o dado certo do `config.md`; se não leu, o campo foi corrigido.

## Entrega
- PR com `docs/nave/config.md` e a linha no arquivo de instruções da plataforma.
- Na conversa: o que foi achado sozinho, o que a pessoa respondeu e o que ficou `a confirmar`.

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/o-que-procurar.md](referencias/o-que-procurar.md) | No passo 1, lista do que procurar e onde |
| [referencias/plataformas.md](referencias/plataformas.md) | No passo 2, onde cada plataforma lê instruções e skills |
| [referencias/perguntas.md](referencias/perguntas.md) | No passo 3, ordem e texto das perguntas |
| [modelos/config.md](modelos/config.md) | No passo 4, o arquivo a preencher |

## Fora do escopo
- Instalar ferramentas, criar contas ou conectar serviços pagos; a skill anota o que existe.
- Escolher modelo de IA por agente; é da `economia-de-tokens`.
- Montar a estrutura do GitHub; é da `github-estrutura`.
- Guardar segredo de qualquer tipo.

## Fontes
- [setup-matt-pocock-skills](https://github.com/mattpocock/skills/tree/main/skills/engineering/setup-matt-pocock-skills), de Matt Pocock (MIT): a ideia de explorar, perguntar uma seção por vez e gravar a configuração local.
- [AGENTS.md](https://agents.md/): formato aberto de instruções para agentes de código.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: explorar, perguntar uma coisa por vez, gravar `docs/nave/config.md` e conferir com uma skill |

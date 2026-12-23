---
name: detectar-stack
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Lê os arquivos de um projeto (package.json, requirements.txt, Dockerfile, composer.json e outros) e diz em que tecnologia ele é feito e qual o caminho mais curto para publicar. Use antes de todo deploy, ao receber um projeto novo, quando ninguém sabe dizer "em que isso foi feito" ou quando o deploy falhou por comando errado.
---

# Detectar stack

Antes de publicar um site ou sistema, é preciso saber em que ele foi feito: cada tecnologia (a *stack*) se publica de um jeito. A palavra que guia esta skill é **prova**: cada conclusão aponta o arquivo do projeto que a sustenta.

## Quando usar
- Antes de todo deploy, mesmo de um projeto já conhecido (a stack pode ter mudado).
- Ao receber um projeto novo ou de outra equipe.
- Quando o deploy falhou e a suspeita é comando errado para aquela stack.

Para levantar servidores, domínios, custos e acessos de um projeto inteiro, use `mapear-infra` (DevOps). Aqui o foco é o código que vai ao ar.

## Regras
- Concluir só pelo que está nos arquivos. Sem arquivo que prove, a resposta é "não identificado" e uma pergunta à pessoa.
- Copiar os comandos de build e start do próprio projeto (`scripts` do package.json, Dockerfile, Procfile), em vez de supor o comando padrão do framework.
- Abrir só arquivos de manifesto. Arquivo `.env` e parecidos ficam fechados: basta registrar que existem e confirmar que estão no `.gitignore`.
- Ler só o necessário: o script e uma busca por nome de arquivo bastam na maioria dos casos.
- Quando houver mais de uma stack (site e API, por exemplo), perguntar qual delas vai ao ar agora.

## Passo a passo
1. **Achar a raiz do projeto.** Combinar com a pessoa qual pasta ou repositório vai ao ar e em qual branch ou versão (tag, commit).
   **Pronto quando:** a pasta e a versão estão anotadas.
2. **Rodar o detector.** `python3 scripts/detectar_stack.py <pasta>` (ou `--json` para guardar). Ele lê os manifestos, aponta Docker, hospedagem indicada, CI e avisa de `.env` sem abrir o conteúdo.
   **Pronto quando:** a saída do script está guardada, com stack e provas, ou com "não identificada".
3. **Resolver as dúvidas.** Se o script apontou mais de uma stack, nenhuma, ou subpastas com projeto, abrir [sinais-por-arquivo.md](referencias/sinais-por-arquivo.md) e perguntar à pessoa o que faltar, uma pergunta por vez.
   **Pronto quando:** existe uma stack principal escolhida, com a prova e a confirmação da pessoa quando houve dúvida.
4. **Anotar os comandos do projeto.** Copiar build, start, versão do runtime (Node, Python, PHP) e gerenciador de pacotes exatamente como estão nos arquivos.
   **Pronto quando:** cada comando da ficha tem o arquivo de origem ao lado; o que não existe está escrito "não definido no projeto".
5. **Escolher o caminho mais curto.** Cruzar a stack com a hospedagem que o cliente já usa em [caminhos-por-stack.md](referencias/caminhos-por-stack.md).
   **Pronto quando:** a ficha diz o caminho (copiar arquivos, build e reiniciar, subir imagem) e a plataforma.
6. **Entregar a ficha.** No formato abaixo, e passar para `deploy-minimo`.
   **Pronto quando:** a ficha está completa, inclusive a linha "o que não conferi".

## Entrega
```
Projeto: <pasta ou repositório> @ <tag ou commit>
Stack: <linguagem> / <framework> (prova: <arquivo>)
Runtime: <versão> (prova: <arquivo>) | não definido no projeto
Gerenciador: <npm, pnpm, pip...> (prova: <arquivo>)
Build: <comando copiado> | Start: <comando copiado>
Empacotamento: <Dockerfile, compose> | nenhum
Hospedagem: <onde vai ao ar> (prova: <arquivo> ou "dito pela pessoa")
Caminho mais curto: <linha de caminhos-por-stack.md>
Atenção: <.env encontrado, duas stacks, sem lockfile...>
O que não conferi: <ex.: não rodei o build; versão do servidor não consultada>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [scripts/detectar_stack.py](scripts/detectar_stack.py) | Passo 2, sempre |
| [scripts/testar_detectar_stack.py](scripts/testar_detectar_stack.py) | Depois de mudar o detector: `python3 scripts/testar_detectar_stack.py` |
| [referencias/sinais-por-arquivo.md](referencias/sinais-por-arquivo.md) | Passo 3, quando o script não decide sozinho |
| [referencias/caminhos-por-stack.md](referencias/caminhos-por-stack.md) | Passo 5, para escolher o caminho de publicação |
| [exemplos/ficha-ficticia.md](exemplos/ficha-ficticia.md) | Para ver uma ficha pronta |

## Fora do escopo
- Rodar o build ou publicar: é da skill `deploy-minimo`.
- Avaliar se a stack é boa ou propor troca de tecnologia (Tech Lead).
- Mapear servidores, DNS e custos (`mapear-infra`, do DevOps).
- Medir velocidade da página: `../../../../skills/velocidade-e-rede/SKILL.md`.

## Fontes
- [package.json, documentação do npm](https://docs.npmjs.com/cli/v11/configuring-npm/package-json/)
- [Formato do requirements.txt, documentação do pip](https://pip.pypa.io/en/stable/reference/requirements-file-format/)
- [Escrevendo o pyproject.toml, Python Packaging User Guide](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/)
- [Esquema do composer.json, Composer](https://getcomposer.org/doc/04-schema.md)
- [Referência do Dockerfile, Docker](https://docs.docker.com/reference/dockerfile/) e [Docker Compose](https://docs.docker.com/compose/)
- [Config no ambiente, The Twelve-Factor App](https://12factor.net/config)
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: detector em Python com testes, ficha de stack, sinais por arquivo e caminhos por stack |

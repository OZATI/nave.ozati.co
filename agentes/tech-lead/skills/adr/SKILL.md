---
name: adr
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Registra uma decisão de arquitetura em uma página (o problema, a escolha, as alternativas e o porquê) dentro do repositório. Use quando o time escolher stack, banco, serviço externo ou formato de dado, quando alguém perguntar "por que fizemos assim?" ou quando uma decisão antiga for trocada.
---

# ADR, registro de decisão de arquitetura

Uma página curta que guarda **por que** o time escolheu um caminho, para quem chegar depois não precisar adivinhar. ADR quer dizer *Architecture Decision Record* (registro de decisão de arquitetura). A palavra que guia esta skill é **porquê**: o código já mostra o que foi feito; o ADR mostra a razão e o que foi deixado de lado.

## Quando usar
- Escolha de stack, banco, serviço externo, hospedagem ou biblioteca central.
- Formato de dado ou integração que outros sistemas vão usar.
- Algo feito de um jeito diferente do óbvio, de propósito.
- Uma decisão registrada antes foi trocada.

Não é esta skill: planejar as tarefas (use `plano-tecnico`), documentar como usar o sistema (é README ou guia) ou anotar escolhas pequenas que se desfazem em minutos (um comentário no PR basta).

## Regras
- Um ADR por decisão, numerado em sequência (`0001`, `0002`...). O número nunca é reaproveitado.
- Cabe em uma página. Detalhe longo vai num link.
- Escreva o contexto de forma neutra e a decisão em voz ativa ("Usamos X").
- Liste pelo menos duas opções de verdade, incluindo ficar com o que já existe.
- Prefira a stack que a empresa já sabe manter; se a escolha for outra, o porquê diz o que justifica o custo de aprender.
- Guarde o ADR no repositório do código que ele afeta, em Markdown.
- Decisão aceita não se edita: se mudar, escreva um ADR novo que substitui o antigo e marque o antigo como "substituído".
- Status começa em "proposto"; vira "aceito" só com o ok de uma pessoa.
- Número, custo ou prazo citado no ADR tem fonte ou fica "a confirmar".

## Passo a passo
1. **Ver se merece ADR.** Confira os três sinais de [quando-registrar.md](referencias/quando-registrar.md): difícil de desfazer, estranho para quem chega depois sem contexto, e escolhido entre alternativas reais.
   **Pronto quando:** os três sinais estão marcados como sim; se algum for não, a decisão virou um comentário no PR ou no plano e a skill termina.
2. **Achar a pasta e o número.** Use a pasta indicada em `docs/nave/config.md`; sem indicação, `docs/adr/`. Rode `python3 scripts/proximo-adr.py docs/adr --titulo "<título>"` para ver o próximo número e procurar ADR sobre o mesmo assunto.
   **Pronto quando:** o nome do arquivo novo está definido e você sabe se ele substitui algum ADR antigo.
3. **Juntar contexto e opções.** Escreva o problema, as forças em jogo (prazo, custo, quem mantém, dados, segurança) e de 2 a 4 opções com prós e contras. Peça ao astronauta que conhece a área o que falta.
   **Pronto quando:** cada opção tem pelo menos um pró e um contra, e cada fato citado tem fonte ou está marcado "a confirmar".
4. **Escrever o rascunho.** Use o modelo de [modelo-adr.md](referencias/modelo-adr.md) com status "proposto". Para criar o arquivo já com o modelo, rode o script com `--criar`.
   **Pronto quando:** o arquivo existe, cabe em uma página e tem contexto, decisão, porquê, opções e consequências.
5. **Pedir o ok.** Mostre o ADR para quem aprova (do onboarding ou do `docs/nave/config.md`) e ajuste.
   **Pronto quando:** a pessoa aceitou ou recusou, e o status e a data estão atualizados no arquivo.
6. **Ligar ao resto.** Coloque o link do ADR no plano técnico e no PR que implementa a decisão. Se ele substitui outro, no antigo troque o status para "substituído por NNNN" e não mexa no resto do texto.
   **Pronto quando:** o plano ou PR aponta para o ADR e o ADR antigo, se houver, aponta para o novo.

## Entrega
- O arquivo `docs/adr/NNNN-titulo-curto.md`, no formato do modelo, em uma branch com PR.
- Uma mensagem curta: a decisão em uma frase, o status, o link e o que não foi conferido (por exemplo, "custo do serviço não conferido no site", "não testei o desempenho").

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/quando-registrar.md](referencias/quando-registrar.md) | No passo 1, para decidir se vale um ADR |
| [referencias/modelo-adr.md](referencias/modelo-adr.md) | No passo 4, para escrever, e no passo 6, para substituir um ADR antigo |
| [scripts/proximo-adr.py](scripts/proximo-adr.py) | No passo 2, para achar o próximo número; no passo 4, para criar o arquivo |
| [exemplos/adr-banco-de-dados.md](exemplos/adr-banco-de-dados.md) | Para ver um ADR pronto (caso fictício) |

## Fora do escopo
- Escolher a decisão no lugar do time: a skill organiza e registra; quem aprova decide.
- Documentação de uso, manual ou README.
- Decisões de negócio (preço, prioridade, contrato).
- Ferramentas próprias de ADR (como `adr-tools`); o script daqui só numera e cria o arquivo.

## Fontes
- Michael Nygard, [Documenting Architecture Decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions), 2011: seções, status, numeração e substituição.
- Martin Fowler, [Architecture Decision Record](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html): ADR curto, no repositório, sem editar depois de aceito.
- [ADR GitHub organization](https://adr.github.io/) e [MADR 4.0.0](https://adr.github.io/madr/) (MIT ou CC0): modelo com opções consideradas e confirmação.
- Matt Pocock, [ADR-FORMAT.md da skill domain-modeling](https://github.com/mattpocock/skills/blob/main/skills/engineering/domain-modeling/ADR-FORMAT.md) (MIT): os três sinais de quando registrar. Resumido com as nossas palavras; aqui o ADR antigo é marcado como substituído em vez de apagado.
- Tanya Reilly, *The Staff Engineer's Path*, 2022 ([Open Library](https://openlibrary.org/books/OL38407145M)).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 6 passos com critério de pronto, três sinais de quando registrar, modelo, script de numeração e exemplo fictício |

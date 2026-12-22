---
name: bateria
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Roda todos os testes automáticos do projeto e devolve um resumo curto com a saída real, separando falha de verdade, teste instável e problema de ambiente. Use em todo PR, antes de aprovar uma entrega, quando o CI ficar vermelho ou quando alguém perguntar "os testes estão passando?".
---

# Bateria de testes · skill do QA

A bateria é o conjunto de testes automáticos que o próprio projeto já tem; rodar a bateria é apertar um botão e ver o que passou e o que quebrou. A palavra que guia é **saída na mão**: só se diz "passou" com a saída do comando colada na entrega.

## Quando usar
- Todo PR, antes de aprovar.
- CI vermelho e ninguém sabe por quê.
- Antes de passar uma entrega ao Deploy.
- Pergunta direta: "os testes estão passando?".

Não é esta skill: escrever teste novo (é de quem faz a mudança, com as skills `api` ou `fatia-completa`); conferir a tela à mão (use `teste-tela`); registrar o erro achado (use `relato-bug`).

## Regras
- Usar o comando que o projeto e o CI já usam. Se os dois forem diferentes, rodar o do CI e anotar a diferença.
- Rodar a bateria inteira na branch do PR, atualizada. Parte da bateria só para investigar, nunca para aprovar.
- Ler o código de saída do comando, não só o texto: diferente de zero é reprovado até explicar.
- Teste instável conta como problema: rodar de novo é para classificar, não para esconder.
- Nunca mudar, pular ou apagar um teste para a bateria ficar verde. Se o teste está errado, isso vira relato para quem é dono dele.
- Relatório e print sem segredo nem dado pessoal; mascarar se aparecer.
- Escrever o resultado como ele saiu. Número de testes, tempo e cobertura vêm da saída, nunca de estimativa.

## Passo a passo
1. **Achar o comando.** Procurar, nesta ordem: workflow do CI (`.github/workflows/`), `package.json` (scripts `test`, `test:e2e`), `pyproject.toml`, `Makefile`, `README`. Ver [comandos-por-stack.md](referencias/comandos-por-stack.md).
   **Pronto quando:** a lista de comandos (unidade, integração, ponta a ponta) está anotada com a origem de cada um.
2. **Preparar o ambiente.** Branch do PR atualizada, dependências instaladas como o projeto manda, variáveis de ambiente de **teste** (nunca as de produção), banco e serviços de teste no ar se a bateria pede.
   **Pronto quando:** o comando de instalação terminou sem erro e as variáveis que os testes pedem existem com valores de teste.
3. **Rodar inteira e guardar.** Rodar cada comando gerando relatório JUnit XML quando a ferramenta permite, e guardar a saída de texto e o código de saída.
   **Pronto quando:** cada comando tem saída guardada e código de saída anotado.
4. **Resumir.** Rodar `python3 scripts/resumir-junit.py <relatórios>` para a tabela e a lista de falhas. Sem relatório XML, montar a mesma tabela a partir da saída de texto.
   **Pronto quando:** a tabela tem passou, falhou, erro, pulado e total, e bate com a última linha da saída da ferramenta.
5. **Classificar cada falha.** Rodar de novo só as falhas (ex.: `pytest --lf`) e usar a tabela de [ler-falhas.md](referencias/ler-falhas.md): falha real, instável, ambiente ou teste desatualizado.
   **Pronto quando:** toda falha tem uma classe e uma evidência (a mensagem, a segunda rodada, a diferença de ambiente).
6. **Decidir e entregar.** Aprovado só se todas as rodadas obrigatórias passaram. Cada falha real vira relato pela skill `relato-bug`; instável e ambiente vão como pendência com dono.
   **Pronto quando:** a entrega está no formato abaixo, com a decisão e a saída real anexada.

## Entrega
```markdown
**Bateria:** <projeto> · branch <nome> · commit <hash curto>
**Decisão:** APROVADO | REPROVADO | NÃO RODEI (<motivo>)

| Comando | Passou | Falhou | Erro | Pulado | Total | Código de saída |
|---|---|---|---|---|---|---|

**Falhas:** <teste> · <classe> · <evidência> · <relato aberto ou dono>
**Pulados:** <quantos e por quê, se o motivo aparece na saída>
**O que não rodei:** <ex.: testes de ponta a ponta precisam de serviço que não subiu>
**Saída completa:** anexo ou link do log do CI
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/comandos-por-stack.md](referencias/comandos-por-stack.md) | No passo 1 e 3, para achar o comando e gerar o relatório XML |
| [referencias/ler-falhas.md](referencias/ler-falhas.md) | No passo 5, para classificar cada falha |
| [scripts/resumir-junit.py](scripts/resumir-junit.py) | No passo 4, para transformar relatórios JUnit XML na tabela |
| [exemplos/pr-com-falha.md](exemplos/pr-com-falha.md) | Para ver uma bateria com uma falha real e uma instável |

## Fora do escopo
- Escrever ou consertar testes de outra pessoa: vira relato para o dono.
- Montar o CI do zero: astronauta CI/CD.
- Teste de carga, de segurança ou de invasão.
- Aprovar subida para produção: QA aprova a bateria; quem libera é uma pessoa.

## Fontes
Conferidas em 12/12/2026.
- [pytest, códigos de saída](https://docs.pytest.org/en/stable/reference/exit-codes.html), [rodar de novo só as falhas](https://docs.pytest.org/en/stable/how-to/cache.html) e [saída e relatório JUnit XML](https://docs.pytest.org/en/stable/how-to/output.html).
- [Jest, CLI](https://jestjs.io/docs/cli) e [jest-junit](https://github.com/jest-community/jest-junit).
- [Playwright, Reporters](https://playwright.dev/docs/test-reporters) (relatório JUnit).
- Livros do QA: *Lessons Learned in Software Testing* (Kaner, Bach e Pettichord) e *Agile Testing* (Crispin e Gregory), ver o `AGENTE.md`.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: comando do projeto, bateria inteira, falhas classificadas, script que resume JUnit XML, exemplo fictício |

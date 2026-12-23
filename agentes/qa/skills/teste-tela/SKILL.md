---
name: teste-tela
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Testa uma tela nova à mão, no navegador, como uma pessoa usaria: o caminho feliz, pelo menos três casos de erro, celular e computador, teclado e leitura básica de acessibilidade, com print de cada achado. Use quando uma tela nova ou mudada chega para revisão, antes de aprovar um PR com mudança visual, ou quando o teste automático não cobre a tela.
---

# Teste de tela · skill do QA

Testar uma tela é usar a página como o cliente usaria, com um roteiro na mão, e anotar tudo o que não sai como o combinado. A palavra que guia é **caminho feliz mais três**: primeiro o caminho em que tudo dá certo, depois pelo menos três jeitos de dar errado, e cada achado com print.

## Quando usar
- Tela nova ou mudada num PR.
- Funcionalidade que o teste automático não cobre (ou cobre só o caminho feliz).
- Antes de mostrar a tela ao cliente.

Não é esta skill: rodar os testes automáticos (use `bateria`); escrever o relato do erro achado (use `relato-bug`); auditoria completa de acessibilidade (skill `acessibilidade` do Frontend, se o time tiver).

## Regras
- Testar contra o critério de aceite da tarefa. Sem critério, pedir antes de começar; não inventar o que a tela "deveria" fazer.
- Usar o ambiente de teste e um usuário de teste. Nunca conta de cliente real nem produção, salvo pedido claro de uma pessoa.
- Ação que muda dado de verdade (enviar e-mail, cobrar, apagar) só com ok de uma pessoa.
- Seguir o roteiro, e anotar também o que aparecer fora dele.
- Cada achado com print e com os passos exatos que levaram a ele.
- Print e gravação sem dado pessoal real nem segredo; mascarar se aparecer.
- Navegador integrado primeiro; mouse e teclado do computador só quando ele não resolve.

## Passo a passo
1. **Preparar.** Juntar endereço da tela, usuário de teste com o papel certo, critérios de aceite e o que mudou no PR.
   **Pronto quando:** a tela abre no navegador integrado com o usuário de teste e a lista de critérios está escrita.
2. **Montar o roteiro.** Uma linha por critério (caminho feliz) e pelo menos três casos de erro escolhidos em [casos-de-erro.md](referencias/casos-de-erro.md), pelos riscos desta tela.
   **Pronto quando:** o roteiro tem o caminho feliz e no mínimo três casos de erro, cada um com o resultado esperado escrito antes de testar.
3. **Caminho feliz.** Fazer o caminho como a pessoa faria, do começo ao fim, no computador.
   **Pronto quando:** cada critério de aceite está marcado "ok" ou "falhou", com print do fim do caminho.
4. **Casos de erro.** Um por vez. Conferir a mensagem (diz o que fazer?), o dado (ficou salvo pela metade?) e a tela (travou, sumiu algo?).
   **Pronto quando:** cada caso tem resultado obtido ao lado do esperado e print.
5. **Celular, teclado e acessibilidade básica.** Repetir o caminho feliz em largura de celular. Fazer o caminho só com teclado. Rodar a lista curta de [acessibilidade-rapida.md](referencias/acessibilidade-rapida.md).
   **Pronto quando:** as três conferências estão marcadas "ok" ou com achado e print.
6. **Registrar os achados.** Cada achado vira relato pela skill `relato-bug`, com gravidade. Achado pequeno de texto ou alinhamento pode ir numa lista só, num relato só.
   **Pronto quando:** todo "falhou" do roteiro aponta para um relato.
7. **Devolver.** Aprovado, ou lista de problemas com print, no formato abaixo.
   **Pronto quando:** a entrega foi enviada a quem fez o PR, com a decisão e o que não foi testado.

## Entrega
```markdown
**Tela:** <nome> · <endereço do ambiente de teste> · PR <link>
**Decisão:** APROVADO | APROVADO COM RESSALVAS | REPROVADO
**Testado em:** <navegador e versão> · computador <largura> · celular <largura ou aparelho emulado>

| # | Caso | Esperado | Obtido | Resultado | Relato |
|---|---|---|---|---|---|
| 1 | Caminho feliz: ... | ... | ... | ok | |
| 2 | Erro: ... | ... | ... | falhou | <link> |

**Teclado:** ok | achado · **Celular:** ok | achado · **Acessibilidade básica:** ok | achados
**O que não testei:** <ex.: Safari, leitor de tela, conexão lenta>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/casos-de-erro.md](referencias/casos-de-erro.md) | No passo 2, para escolher os casos de erro pelos riscos da tela |
| [referencias/acessibilidade-rapida.md](referencias/acessibilidade-rapida.md) | No passo 5, lista curta de acessibilidade |
| [referencias/navegador.md](referencias/navegador.md) | Para emular celular, tirar print e gravar os passos no navegador |
| [exemplos/tela-de-cadastro.md](exemplos/tela-de-cadastro.md) | Para ver um roteiro e uma entrega completos |

## Fora do escopo
- Testes automáticos: `bateria`; escrever teste novo é de quem faz a tela.
- Auditoria completa de acessibilidade e teste com leitor de tela: Frontend ou especialista.
- Teste de carga e de segurança.
- Opinião de design (cor, espaçamento) sem critério: vai como sugestão, não como falha.

## Fontes
Conferidas em 12/12/2026.
- [W3C WAI, Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) e [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- [Playwright, Codegen](https://playwright.dev/docs/codegen), [Emulation](https://playwright.dev/docs/emulation) e [Screenshots](https://playwright.dev/docs/screenshots).
- Livros do QA, listados no meu AGENTE.md: [Lessons Learned in Software Testing](https://openlibrary.org/books/OL7611827M) (Kaner, Bach e Pettichord) e [Agile Testing](https://openlibrary.org/books/OL22552744M) (Crispin e Gregory).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: roteiro com caminho feliz e no mínimo três erros, celular, teclado, acessibilidade rápida, achados com print, exemplo fictício |

# Teste de ponta a ponta

O teste de ponta a ponta abre a tela num navegador de verdade, faz o que a pessoa faria e confere o que ela veria. Ele prova que tela, rota e banco conversam.

## Qual ferramenta
| Situação | Usar |
|---|---|
| O projeto já tem testes de tela (Playwright, Cypress ou outro) | O que já existe |
| Não tem nada e a stack é web | [Playwright](https://playwright.dev/docs/intro) (Apache-2.0), se a pessoa aprovar a dependência nova |
| Não dá para instalar nada | Roteiro manual no navegador integrado, com prints, e anotar "sem teste automático" no PR |

## Como escrever (Playwright, ilustrativo)
```js
import { test, expect } from "@playwright/test";

test("secretaria cadastra aluno e vê na lista", async ({ page }) => {
  await page.goto("/alunos");
  await page.getByRole("button", { name: "Novo aluno" }).click();
  await page.getByLabel("Nome").fill("Ana Exemplo");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("row", { name: /Ana Exemplo/ })).toBeVisible();
});
```
Boas práticas da documentação do Playwright, com as nossas palavras:
- Testar o que a pessoa vê, não detalhes internos nem classes CSS.
- Achar elementos pelo papel, rótulo ou texto (`getByRole`, `getByLabel`), que sobrevivem a mudanças de layout.
- Usar as asserções que esperam sozinhas (`await expect(...).toBeVisible()`), em vez de pausas fixas.
- Cada teste prepara os próprios dados e não depende da ordem dos outros.
- Para descobrir os localizadores, `npx playwright codegen <url>` grava os cliques e sugere o código.
- Falhou no CI? `npx playwright test --trace on` e `npx playwright show-report` mostram o passo a passo da falha.

Se o teste não acha um botão pelo papel e nome, muitas vezes a tela tem um problema de acessibilidade (botão sem texto, campo sem rótulo). Conserte a tela, não o teste.

## Dados do teste
- Banco de teste separado, preparado e limpo pelo próprio teste ou pelo projeto.
- Usuário de teste com papel definido; nunca conta de cliente real.

## Prints para o PR
- Computador e celular. No Playwright, dá para emular aparelho e tamanho de tela ([Emulation](https://playwright.dev/docs/emulation)) e salvar imagem com `page.screenshot` ([Screenshots](https://playwright.dev/docs/screenshots)).
- No navegador integrado: abrir a tela, fazer o caminho e salvar o print.
- Print sem dado pessoal real.

## Fontes
Conferidas em 12/12/2026: [Playwright, Best Practices](https://playwright.dev/docs/best-practices), [Codegen](https://playwright.dev/docs/codegen), [Emulation](https://playwright.dev/docs/emulation), [Screenshots](https://playwright.dev/docs/screenshots).

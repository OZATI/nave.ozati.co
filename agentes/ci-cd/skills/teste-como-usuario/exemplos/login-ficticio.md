# Exemplo: teste de login na web

> **Exemplo fictício.** O app "agenda-exemplo", a tela, o roteiro, as rodadas e os resultados abaixo são inventados para mostrar a forma. Não são saída real.

## Passo 1, roteiro (aprovado pelo QA)
1. A pessoa abre a página inicial.
2. Clica em "Entrar".
3. Digita o e-mail de teste no campo "E-mail".
4. Digita a senha de teste no campo "Senha".
5. Clica em "Continuar".
6. Deve ver o título "Minha agenda".

## Passo 2, ferramenta
Playwright: é web e o projeto já usa Node. `npx playwright test` com o exemplo da instalação passou.

## Passo 3, teste
```ts
import { test, expect } from '@playwright/test';

test('pessoa entra e vê a agenda', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Entrar' }).click();
  await page.getByLabel('E-mail').fill(process.env.USUARIO_TESTE!);
  await page.getByLabel('Senha').fill(process.env.SENHA_TESTE!);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByRole('heading', { name: 'Minha agenda' })).toBeVisible();
});
```
Usuário e senha vêm de variável de ambiente; no CI, de *secrets*.

## Passos 4 e 5, rodadas
- Antes da tela existir: falhou em "Entrar" não encontrado (motivo esperado).
- Depois: passou. Três seguidas: 3/3.

## Entrega
```
Fluxo: login  · Plataforma: web  · Ferramenta: Playwright
Roteiro: abrir, Entrar, e-mail, senha, Continuar, ver "Minha agenda"
Arquivo: tests/login.spec.ts
Rodadas locais: 3/3 passou
CI: (link da rodada) · relatório em playwright-report
O que não conferi: Firefox e WebKit (só Chromium no CI); tela de celular
```

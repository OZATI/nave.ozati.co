# Playwright para web

Playwright (Apache-2.0) abre Chromium, Firefox e WebKit e age como uma pessoa. Páginas conferidas em 12/12/2026 em playwright.dev (links no fim).

## Começar
| Para | Comando |
|---|---|
| Instalar no projeto (novo ou existente) | `npm init playwright@latest` |
| Rodar os testes | `npx playwright test` |
| Modo visual, passo a passo | `npx playwright test --ui` |
| Ver o relatório | `npx playwright show-report` |
| Gravar cliques e pegar seletores | `npx playwright codegen <url>` |
| Gravar trace no computador | `npx playwright test --trace on` |

Requisitos (Node, sistemas) mudam a cada versão: confira em https://playwright.dev/docs/intro antes de instalar.

## Como escrever
- Seletor pelo que a pessoa vê: `page.getByRole('button', { name: 'Entrar' })`, `getByLabel`, `getByText`. Evite CSS e XPath, que quebram quando o HTML muda.
- Asserção que espera: `await expect(page.getByText('Bem-vinda')).toBeVisible();`. Evite checagens que não esperam, como `isVisible()`.
- Testes isolados: cada um com o próprio estado. Para login repetido, use um projeto de setup que entra uma vez e reaproveita o estado.
- Site de terceiro: simule a resposta com a API de rede em vez de chamar o serviço de verdade.
- Use o lint com a regra `no-floating-promises` para pegar `await` esquecido.

## No CI (GitHub Actions)
O guia oficial gera `.github/workflows/playwright.yml` com estes passos, que você pode encaixar no job do `pipeline-minimo`:

```yaml
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v5
        if: ${{ !cancelled() }}
        with:
          name: playwright-report
          path: playwright-report/
```

- No CI, prefira o trace a vídeo e print: por padrão ele é gravado na primeira nova tentativa de um teste que falhou.
- Relatório, trace e log podem conter senha, token ou código. Guarde só como artefato do CI do projeto.

## Desktop
- Electron: Playwright tem suporte experimental; veja https://www.electronjs.org/docs/latest/tutorial/automated-testing
- Tauri: WebDriver oficial em https://tauri.app/develop/tests/webdriver/ ; sem ele, teste a versão web com Playwright.

## Fontes
- https://playwright.dev/docs/intro
- https://playwright.dev/docs/best-practices
- https://playwright.dev/docs/ci-intro
- https://playwright.dev/docs/locators
- https://playwright.dev/docs/trace-viewer

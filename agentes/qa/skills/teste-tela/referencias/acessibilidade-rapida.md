# Acessibilidade rápida

Dez minutos por tela, sem ferramenta paga. Não substitui uma auditoria; pega os problemas mais comuns. Base: as Easy Checks do W3C e critérios da WCAG 2.2 (nível entre parênteses).

| # | Conferir | Como | Critério WCAG 2.2 |
|---|---|---|---|
| 1 | Título da aba descreve a tela | Olhar a aba | 2.4.2 Título da página (A) |
| 2 | Imagens com texto alternativo | Inspecionar as imagens; enfeite pode ter `alt=""` | 1.1.1 Conteúdo não textual (A) |
| 3 | Títulos da tela fazem sentido em sequência | Ler só os títulos | 2.4.6 Cabeçalhos e rótulos (AA) |
| 4 | Contraste do texto | Ferramenta de contraste do navegador: 4,5:1 para texto comum, 3:1 para texto grande | 1.4.3 Contraste mínimo (AA) |
| 5 | Tudo funciona só com teclado | Tab, Shift+Tab, Enter, Espaço, Esc em menus e janelas | 2.1.1 Teclado (A) |
| 6 | Dá para ver onde está o foco | Ao apertar Tab, algo destaca o elemento | 2.4.7 Foco visível (AA) |
| 7 | Campos com rótulo | Clicar no rótulo leva ao campo; placeholder não é rótulo | 3.3.2 Rótulos ou instruções (A) |
| 8 | Erro identificado em texto | Provocar erro: a mensagem diz qual campo e o que fazer, sem depender só de cor | 3.3.1 Identificação de erro (A) |
| 9 | Texto aumenta sem quebrar | Zoom do navegador em 200% | 1.4.4 Redimensionar texto (AA) |
| 10 | Alvos de toque no celular | Botões e links com pelo menos 24 por 24 pixels CSS ou espaço suficiente entre eles | 2.5.8 Tamanho do alvo, mínimo (AA) |

## Dica do teste automático
Se a tela tem teste de ponta a ponta que acha os elementos por papel e rótulo (como recomenda a documentação do Playwright), um botão sem nome ou campo sem rótulo costuma aparecer ali também. Não acha pelo papel? Provavelmente é achado de acessibilidade.

## Fontes
Conferidas em 12/12/2026.
- [W3C WAI, Easy Checks, A First Review of Web Accessibility](https://www.w3.org/WAI/test-evaluate/preliminary/).
- [WCAG 2.2, Recomendação do W3C](https://www.w3.org/TR/WCAG22/).
- [Playwright, Best Practices](https://playwright.dev/docs/best-practices).

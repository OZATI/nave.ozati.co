# Ferramentas de teste

Cada ferramenta vê uma parte. Use as quatro camadas; nenhuma sozinha garante acessibilidade.

| Camada | Ferramenta | O que acha | O que não acha |
|---|---|---|---|
| HTML | `scripts/checar-html.py` | Falta de `lang`, título, `alt`, rótulo, nome de botão e link, `tabindex` positivo, título pulando nível, id repetido, zoom bloqueado | O que o JavaScript monta depois; se o `alt` faz sentido; foco e ordem |
| Navegador, automático | Lighthouse, categoria acessibilidade (no DevTools ou `npx lighthouse <url> --only-categories=accessibility`) | Problemas verificáveis por máquina na página já montada | Se a experiência faz sentido; muitos problemas de teclado e leitura |
| Navegador, manual | DevTools, painel de acessibilidade: árvore de acessibilidade, nome, papel e propriedades calculadas de cada elemento | Se o botão tem o nome e o papel certos de fato | Fluxo completo |
| Pessoa | Teclado e leitor de tela | Se dá para terminar a tarefa | Nada substitui, mas não escala |

## Teclado (sempre)
| Tecla | Esperado |
|---|---|
| Tab / Shift+Tab | Vai e volta pelos controles, na ordem da leitura |
| Enter | Ativa link e botão; envia formulário |
| Espaço | Ativa botão, marca caixa |
| Setas | Movem dentro de grupo de rádio, abas, menu, lista |
| Esc | Fecha modal, menu, sugestão |

Durante o percurso: o foco aparece sempre? Fica preso em algum lugar? Some atrás de algo fixo?

## Leitor de tela (quando a tela tem componente novo)
- Windows: NVDA (gratuito) com Firefox ou Chrome.
- macOS e iOS: VoiceOver, que já vem no sistema.
- Android: TalkBack, que já vem no sistema.
Confira: o nome falado de cada controle, o estado (expandido, marcado), os avisos de "Salvo" e a mensagem de erro.

## Zoom, largura e preferências
- Zoom do navegador em 200%.
- DevTools, modo de aparelho, largura de 320 px.
- DevTools, painel Rendering: emular `prefers-reduced-motion` e `prefers-color-scheme`.

## Script: limites
O script lê o HTML como o servidor entrega. Em aplicação que monta a tela no navegador (React, Vue, Svelte sem renderização no servidor), salve o HTML já montado (DevTools, copiar o elemento `html`) e rode o script nesse arquivo.

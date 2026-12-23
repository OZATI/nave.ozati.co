---
name: acessibilidade
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Checklist de acessibilidade no código antes de abrir o PR, com HTML semântico, rótulos, nomes de botões, foco, teclado, avisos e movimento, mais um script que acha erros no HTML e a ferramenta do navegador. Use antes de todo PR que mexe em tela, quando o UX entregar anotações de acessibilidade, quando um teste automático reclamar de acessibilidade ou quando alguém disser "não funciona no teclado".
---

# Acessibilidade

Esta skill confere, antes de pedir revisão, se o código da tela funciona para quem usa só o teclado, ouve a página num leitor de tela ou amplia o texto. A palavra que guia é **nativo**: o HTML certo já resolve a maior parte; o resto se confere com teclado e ferramenta.

## Quando usar
- Antes de todo PR que cria ou muda uma tela ou um componente.
- O UX entregou anotações de acessibilidade (ordem do foco, textos alternativos, rótulos).
- Teste automático ou Lighthouse apontou problema de acessibilidade.

**Quando não é esta skill:** decidir cores, contraste, tamanho de toque e o que a tela precisa ter é a skill `acessibilidade-wcag` do UX, em `../../../ux/skills/acessibilidade-wcag/`. Esta aqui confere **se o código entrega** o que foi decidido; não refaz a revisão de design. Construir o componente é a `componente`.

## Regras
- Usar o elemento HTML nativo antes de ARIA; ARIA só quando o nativo não existe e seguindo o padrão do ARIA Authoring Practices Guide (W3C).
- Implementar as anotações do UX como vieram (textos alternativos, rótulos, ordem do foco, mensagens). Se faltar anotação, perguntar ao UX em vez de inventar.
- Usar as cores pelos tokens aprovados pelo UX; cor nova volta para o UX medir.
- Manter o foco sempre visível: estilizar com `:focus-visible`, nunca só remover o contorno.
- Deixar a ordem do código igual à ordem visual; `tabindex` só 0 ou -1.
- Respeitar `prefers-reduced-motion` em toda animação que não for essencial.
- Colar no PR a saída real das conferências; o que não foi testado vai escrito.

## Passo a passo
1. **Juntar o que foi decidido.** Abrir a tarefa, o design e as anotações do UX. Listar as telas e componentes que o PR muda.
   **Pronto quando:** a lista de telas está escrita e as anotações do UX estão à mão (ou anotado "sem anotação do UX").
2. **Rodar o script no HTML.** `python3 scripts/checar-html.py <arquivo.html | URL>` no HTML gerado (build ou servidor local). Corrigir os erros; avaliar os avisos.
   **Pronto quando:** o script sai com 0 erro, e cada aviso que ficou tem motivo anotado.
3. **Passar o checklist.** Seguir [checklist-do-pr.md](referencias/checklist-do-pr.md) item por item nas telas da lista.
   **Pronto quando:** cada item está marcado como ok, corrigido ou não se aplica.
4. **Teclado de ponta a ponta.** No navegador, fazer a tarefa principal só com Tab, Shift+Tab, Enter, Espaço, Esc e setas.
   **Pronto quando:** a tarefa foi concluída só com teclado, o foco esteve sempre visível e a ordem bateu com a anotação do UX.
5. **Ferramenta do navegador.** Rodar a auditoria de acessibilidade do Lighthouse e olhar a árvore de acessibilidade do DevTools nos elementos interativos. Ver [ferramentas-de-teste.md](referencias/ferramentas-de-teste.md).
   **Pronto quando:** os itens apontados pelo Lighthouse estão corrigidos ou explicados, e o nome e o papel dos controles novos foram conferidos na árvore.
6. **Zoom, largura e movimento.** Ampliar para 200%, ver em 320 px de largura e ligar "reduzir movimento" no sistema ou no DevTools.
   **Pronto quando:** nada some nem se sobrepõe, não há rolagem para os lados e as animações param ou ficam suaves.
7. **Registrar no PR.** Colar a saída do script, o resultado do Lighthouse e o checklist. Escrever o que não foi testado.
   **Pronto quando:** o PR tem a seção de acessibilidade preenchida com saídas reais.

## Entrega
Seção no PR:
```markdown
### Acessibilidade
- Script: `checar-html.py`: <N erros, N avisos> (saída abaixo)
- Lighthouse, acessibilidade: <itens apontados e o que foi feito>
- Teclado: tarefa <...> concluída só com teclado: <sim/não>
- Zoom 200% e 320 px: <ok/problema>
- Reduzir movimento: <ok/não se aplica>
- Anotações do UX: <todas implementadas | faltou: ...>
- O que não testei: <ex.: leitor de tela real; Safari; aparelho real>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/checklist-do-pr.md](referencias/checklist-do-pr.md) | No passo 3, para conferir item por item |
| [referencias/ferramentas-de-teste.md](referencias/ferramentas-de-teste.md) | Nos passos 4 a 6, para usar teclado, DevTools, Lighthouse e leitor de tela |
| [scripts/checar-html.py](scripts/checar-html.py) | No passo 2, para achar erros no HTML sem navegador |
| [exemplos/pr-do-formulario.md](exemplos/pr-do-formulario.md) | Para ver a seção do PR preenchida (caso fictício) |

## Fora do escopo
- Revisão do design, contraste e escolha de cores (skill `acessibilidade-wcag` do UX).
- Declaração formal de conformidade com a WCAG ou laudo.
- Aplicativo nativo (Android, iOS) e PDF.
- Legendas e audiodescrição de vídeo: a skill confere que o player aceita legenda, não produz a legenda.

## Fontes
Consultadas em 12/12/2026.
- [WCAG 2.2, W3C](https://www.w3.org/TR/WCAG22/): critérios citados no checklist (1.1.1, 1.3.1, 2.1.1, 2.1.2, 2.4.3, 2.4.7, 3.1.1, 3.3.1, 3.3.2, 4.1.2, 4.1.3).
- [ARIA Authoring Practices Guide, W3C](https://www.w3.org/WAI/ARIA/apg/) e [Read Me First](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/).
- [MDN, Acessibilidade](https://developer.mozilla.org/en-US/docs/Web/Accessibility), [:focus-visible](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible), [label](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label), [img](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/img) e [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
- [Chrome DevTools, referência de acessibilidade](https://developer.chrome.com/docs/devtools/accessibility/reference) e [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview).
- Livro do AGENTE.md do Frontend: *Inclusive Design Patterns* (Heydon Pickering).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: checklist do código antes do PR, script de HTML, teclado, Lighthouse e zoom |

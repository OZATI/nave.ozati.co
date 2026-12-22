# HTML nativo primeiro

O elemento nativo já vem com teclado, foco, nome e papel para o leitor de tela. Recriar com `div` e JavaScript dá mais código e mais chance de erro. O guia de práticas de ARIA da W3C abre com o aviso: "No ARIA is better than Bad ARIA" (melhor nenhum ARIA do que ARIA errado).

## Qual elemento usar
| Preciso de | Use | Evite |
|---|---|---|
| Ação na mesma página (enviar, abrir, fechar) | `<button type="button">` ou `type="submit"` no formulário | `div` ou `span` com clique |
| Ir para outro endereço | `<a href="...">` | `button` que muda a página por script |
| Campo com nome | `<label for="id">` + `<input id="id">`, ou o input dentro do label | Só texto de exemplo (placeholder) como rótulo |
| Grupo de opções | `<fieldset>` + `<legend>` com `radio` ou `checkbox` | Lista de `div` clicáveis |
| Escolha numa lista | `<select>` | Menu próprio, salvo motivo forte |
| Janela por cima | `<dialog>` | `div` posicionada sem gerenciar foco |
| Mostrar e esconder | `<details>` + `<summary>` | Script para algo simples |
| Título de seção | `<h1>` a `<h6>`, na ordem | Texto grande em `div` |
| Lista | `<ul>`, `<ol>` | Linhas soltas |
| Tabela de dados | `<table>` com `<th>` | Grade de `div` |
| Imagem | `<img alt="...">` com `width` e `height` | Imagem sem `alt` ou sem tamanho |

## Quando o nativo não basta
Abas, menu de aplicativo, caixa de combinação com busca, árvore: siga o padrão correspondente no ARIA Authoring Practices Guide (W3C), que descreve teclado, papéis e estados esperados. Teste com teclado e no leitor de tela antes do PR.

## Cuidados comuns
- `button` dentro de `form` é `submit` por padrão; declare `type="button"` quando não envia.
- Não tire o contorno de foco (`outline: none`) sem pôr outro visível no lugar; use `:focus-visible` para estilizar.
- Botão só com ícone precisa de nome: texto escondido visualmente ou `aria-label`.
- Imagem com `width` e `height` (ou `aspect-ratio` no CSS) reserva o espaço e evita que a tela pule (web.dev).

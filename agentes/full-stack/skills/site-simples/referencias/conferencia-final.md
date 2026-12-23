# Conferência final

Rodar página por página antes do PR. Cada linha vira "ok" ou o motivo de não estar.

## Acessibilidade (base: WCAG 2.2 e as Easy Checks do W3C)
| Conferir | Como | Critério |
|---|---|---|
| Título da página descreve a página | Olhar a aba do navegador | 2.4.2 (A) |
| Idioma declarado | `<html lang="pt-BR">` | 3.1.1 (A) |
| Títulos em ordem, um `h1` | Ler os títulos em sequência | 2.4.6 (AA) |
| Imagens com texto alternativo | Inspecionar cada `img` | 1.1.1 (A) |
| Contraste do texto | Ferramenta de contraste do navegador: pelo menos 4,5:1 para texto comum e 3:1 para texto grande | 1.4.3 (AA) |
| Tudo funciona só com teclado | Tab, Shift+Tab, Enter e Espaço por todo o site | 2.1.1 (A) |
| Foco aparece | Ao usar Tab, dá para ver onde está | 2.4.7 (AA) |
| Alvos de toque grandes o bastante | Botões e links com pelo menos 24 por 24 pixels CSS, ou espaço suficiente entre eles | 2.5.8 (AA) |
| Texto aumenta até 200% sem quebrar | Zoom do navegador em 200% | 1.4.4 (AA) |
| Formulário com rótulos e erros em texto | Ver [formulario.md](formulario.md) | 3.3.1 e 3.3.2 (A) |

A skill `acessibilidade` do Frontend aprofunda, quando o projeto tiver esse astronauta.

## Peso e velocidade
- Rodar o Lighthouse (aba Lighthouse do Chrome DevTools, ou [PageSpeed Insights](https://pagespeed.web.dev/) para página já publicada) no modo celular. Anotar as notas como saíram.
- Imagens no tamanho em que aparecem, em formato moderno quando a hospedagem serve, com `width` e `height` para a página não pular.
- Fonte externa e script de terceiros só se a pessoa pediu; cada um pesa.
- Página que precisa de efeito pesado: skill compartilhada `velocidade-e-rede`.

## Celular e computador
- Abrir no navegador integrado em largura de celular e de computador. Nada cortado, nada com rolagem lateral.
- Print dos dois para o PR.

## Links e textos
- Todo link abre o destino certo; links externos conferidos um a um.
- Nenhum "lorem ipsum" ou marcador esquecido; textos faltando estão listados na entrega.
- Telefone, endereço, preço e horário conferidos com a pessoa.

## Busca e compartilhamento (mínimo)
- `<title>` e `<meta name="description">` próprios em cada página.
- Imagem e título para compartilhamento só se a pessoa forneceu a imagem.

## Fontes
Conferidas em 12/12/2026.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) (critérios e níveis citados acima).
- [W3C WAI, Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/).
- [Lighthouse, visão geral](https://developer.chrome.com/docs/lighthouse/overview).

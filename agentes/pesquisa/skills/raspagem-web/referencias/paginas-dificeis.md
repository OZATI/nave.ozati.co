# Páginas difíceis

O que fazer quando a leitura volta errada. Cada caso: sinal, causa provável, próximo passo.

| Sinal | Causa provável | Próximo passo |
|---|---|---|
| Texto vazio ou só o menu | Conteúdo montado por JavaScript | Trocar para navegador integrado ou Playwright e esperar o conteúdo aparecer |
| "Enable JavaScript" / "Just a moment" / "Checking your browser" | Proteção contra robôs | Parar esse site. Não driblar. Pedir à pessoa para abrir e colar, ou procurar API oficial |
| Captcha | Proteção contra robôs | Parar. Fora do escopo |
| 403 Proibido | Bloqueio do site | Parar e anotar. Não trocar de User-Agent para fingir ser navegador |
| 404 | Página saiu do ar ou URL errada | Anotar na lista de erros; buscar a página nova no próprio site |
| 429 ou 503 | Leitura rápida demais | Esperar, dobrar a pausa, retomar. Repetiu: parar e avisar |
| Preço ou estoque diferente do navegador | Página muda por região, cookie ou login | Anotar a região e se havia sessão; ler pelo navegador integrado para confirmar |
| Lista paginada ("carregar mais", rolagem infinita) | Itens chegam em partes | Navegador integrado com rolagem ou o endereço da página seguinte; parar no limite combinado no passo 1 |
| PDF em vez de página | Conteúdo em arquivo | Baixar e extrair o texto; citar a URL do PDF |
| Texto em imagem | Conteúdo não é texto | Avisar; ler a imagem só se a pessoa pedir, marcando que veio de imagem |

## Regra geral
Se a solução exige se passar por outra pessoa, driblar proteção ou ler mais rápido do que o site aguenta, a resposta é parar e avisar.

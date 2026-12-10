# Pode ou não pode ler

Decisão por site, antes da primeira página. Na dúvida, a resposta é *pode com cuidado* e a pessoa decide.

## Tabela de decisão
| Situação | Decisão | O que fazer |
|---|---|---|
| `robots.txt` libera o caminho e os termos não proíbem coleta automática | Pode | Seguir o ritmo padrão |
| `robots.txt` bloqueia o caminho para todos (`User-agent: *`) | Não pode | Avisar e tirar da lista |
| `robots.txt` não existe (404) | Pode com cuidado | A RFC 9309 trata como tudo liberado; ainda assim ler os termos |
| `robots.txt` dá erro de servidor (5xx) ou não responde | Não pode por enquanto | A RFC 9309 manda tratar como tudo bloqueado; tentar mais tarde |
| Termos proíbem coleta automática ou uso comercial | Não pode | Avisar; sugerir API oficial ou pedir licença ao site |
| Termos falam em "uso pessoal" e o pedido é interno | Pode com cuidado | Registrar o trecho dos termos na entrega |
| Página exige login, assinatura ou paywall | Pode com cuidado | Só com a pessoa abrindo a sessão e autorizando; nunca usar senha de terceiro |
| Página traz dado pessoal de pessoa física (nome com CPF, telefone, endereço) | Não pode, salvo pedido claro | Pedir a finalidade e a base legal (LGPD, art. 7º); sem isso, deixar esses campos de fora |
| O site oferece API oficial ou exportação | Preferir a API | Usar a API, que é mais estável e combinada com o dono |

## Ritmo padrão
- Uma requisição por vez por site.
- Se o `robots.txt` tiver `Crawl-delay`, usar esse valor. Sem ele, esperar alguns segundos entre páginas; ajuste se o site ficar lento ou começar a recusar.
- Resposta 429 (muitas requisições) ou 503: parar o site, esperar e retomar mais devagar. Se repetir, parar e avisar.
- Identificar-se: usar um User-Agent que diga o que é (por exemplo, o nome da ferramenta), não fingir ser outra coisa.

## Como ler o resultado do script
`scripts/checar-robots.py` responde por URL:
- `pode` quando o `robots.txt` libera o caminho.
- `nao-pode` quando bloqueia.
- `sem-robots` quando o arquivo não existe (404).
- `erro` quando não deu para ler (rede, 5xx). Tratar como *não pode por enquanto*.
- `crawl-delay` e `request-rate` quando o arquivo define.

O script olha só o `robots.txt`. Os termos de uso continuam com você: abra a página de termos e procure "robô", "automatizado", "scraping", "crawler", "coleta".

## Fontes
- [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309), seções 2.2 e 2.3 (regras e o que fazer quando o arquivo falta ou dá erro).
- [LGPD, Lei 13.709/2018](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 7º (bases legais).
- Isto não é parecer jurídico. Caso com dinheiro ou dado sensível em jogo vai para um advogado.

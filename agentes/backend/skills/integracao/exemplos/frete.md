# Exemplo: integração com um serviço de frete

> **Exemplo fictício.** A loja, o serviço "FreteJá", as rotas, os nomes de variável e as saídas foram inventados para mostrar a forma. O domínio `.example` é reservado para exemplo (RFC 2606).

## Pedido
"Na finalização da compra da Loja Exemplo, mostrar o preço e o prazo do frete pelo FreteJá."

## Passo 1, pedido fechado
- Operações: só "cotar frete" (etiqueta fica para depois).
- Momento: quando o cliente digita o CEP no carrinho.
- Se o FreteJá cair: o carrinho mostra "Não conseguimos calcular o frete agora; tente de novo em instantes" e o botão de pagar fica desabilitado.
- Documentação: `https://docs.freteja.example/v2` (fictícia); modo de teste com chave própria.

## Passo 2, chave
`.env.example`:
```
FRETE_API_URL=https://sandbox.freteja.example/v2
FRETE_API_KEY=coloque-a-chave-de-teste-aqui
```
`.gitignore` já tinha `.env`. Conferência:
```
$ python3 scripts/procurar-segredos.py .
0 suspeita(s).
```
(saída fictícia; na entrega real, colar a saída de verdade)

## Passos 3 a 5
- Módulo isolado `frete.py` com `cotar(cep, peso_gramas)`; nenhum outro arquivo chama o FreteJá.
- Testes, um por vez: cotação normal · tempo esgotado · 503 com duas novas tentativas e desistência · 429 respeitando `Retry-After` · resposta sem o campo de prazo · chave inválida.
- Chamada real no modo de teste: devolveu duas opções de frete.

## Entrega
**Serviço:** FreteJá · API v2 · documentação: (link fictício acima)
**Operações:** cotar frete
**Variáveis novas (só nomes):** FRETE_API_URL, FRETE_API_KEY
**Se o serviço cair:** mensagem no carrinho, pagar desabilitado, alerta no log sem dado do cliente.
**Testes:** `pytest` → todos passaram (fictício) · chamada no modo de teste: ok.
**Conferência de segredos:** 0 suspeita(s).
**O que não conferi:** chave de produção (fica com o Deploy); limite real de chamadas por minuto do plano contratado.

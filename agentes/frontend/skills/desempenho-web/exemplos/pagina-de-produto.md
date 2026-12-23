# Exemplo: página de produto lenta

> **Caso fictício.** A loja, a página e todos os números abaixo foram inventados para mostrar o formato. Não são medidas reais.

## Pedido
"A página de produto da Loja Exemplo está demorando no celular."

## Passo 2, maior culpado
O elemento do LCP é a foto principal do produto, com `loading="lazy"` e 1,2 MB em JPEG. Piora o LCP.

## Passo 3, correção
- Tirar `loading="lazy"` da foto principal e pôr `fetchpriority="high"`.
- Usar o componente de imagem do framework do projeto, que já gera WebP e `srcset`.
- Fotos da galeria (abaixo da dobra) continuam com `loading="lazy"`.

## Segunda volta (passo 5)
Novo culpado: o banner de cookies entra por cima e empurra o conteúdo. Correção: espaço reservado no rodapé da tela.

## Entrega (seção do PR)
### Desempenho: página de produto, 12/12/2026
Perfil: Lighthouse celular · Rodadas: 3, mediana

| Métrica | Antes | Depois | Meta |
|---|---|---|---|
| LCP | 4,8 s | 2,3 s | ≤ 2,5 s |
| CLS | 0,21 | 0,04 | ≤ 0,1 |
| TBT (laboratório) | 380 ms | 360 ms | ≤ 200 ms |
| INP (campo, se houver) | sem dados de campo | sem dados de campo | ≤ 200 ms |

**Maior culpado:** foto principal adiada e pesada · **O que mudou:** foto sem `lazy`, com prioridade alta e WebP; espaço reservado para o banner de cookies.
**Ficou para a velocidade-e-rede:** TBT alto por script de chat e pixel de anúncio no topo (terceiros, camada 4).
**O que não conferi:** sem dados de campo (página nova); sem aparelho real, só modo de aparelho do DevTools.

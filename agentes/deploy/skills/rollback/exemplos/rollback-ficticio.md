# Exemplo: volta de um site na Netlify

> **Caso fictício.** Projeto, domínio, versões e horários inventados para mostrar a forma. O domínio `.example` é reservado para exemplo (RFC 2606).

## Situação
Às 10h40 a versão 1.5.0 do site-padaria-modelo.example foi publicada pela esteira. Às 10h52 a dona avisou: "o cardápio sumiu".

## Passo 1, sintoma
```
$ curl -sI https://site-padaria-modelo.example/cardapio/
HTTP/2 404
```
No ar: deploy da 1.5.0 (commit `a1b2c3d`). Última boa: 1.4.0, deploy de ontem, marcado como publicado com sucesso no painel.

## Passos 2 e 3
- Plano do deploy da 1.5.0 diz: volta = **Publish deploy** no deploy da 1.4.0.
- Site estático, sem banco: "sem mudança de dados".

## Passo 4, ok
"O cardápio deu 404 depois da 1.5.0. Volto para a 1.4.0 pela Netlify?" Resposta da dona: "volta" (10h55).

## Passos 5 e 6
**Publish deploy** no deploy da 1.4.0 às 10h56.
```
$ curl -sI https://site-padaria-modelo.example/cardapio/
HTTP/2 200
```
Rodapé mostra "v1.4.0". Página do cardápio abre com os itens.

## Passo 7, segurar a volta
A publicação automática está ligada: o próximo merge traria a 1.5.0 de volta. Aberto PR com `git revert -m 1 a1b2c3d`; deploy travado com **Lock** até o PR entrar.

## Entrega
```
Rollback de site-padaria: 1.5.0 -> 1.4.0: feito
Sintoma: /cardapio/ com 404, visto às 10h52
Ok de: dona do site, 10h55
Comando: Publish deploy do deploy 1.4.0 na Netlify
Prova: HTTP/2 200 em /cardapio/; rodapé v1.4.0
Segurar a volta: PR de revert aberto; publicação travada
Linha do tempo: deploy 10h40, sintoma 10h52, ok 10h55, de volta 10h56
O que não conferi: outras páginas além da inicial e do cardápio
```

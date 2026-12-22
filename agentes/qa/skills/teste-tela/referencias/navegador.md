# Navegador: celular, print e gravação

Comece pelo navegador integrado da plataforma. Use as opções abaixo quando ele não bastar.

## Largura de celular
| Onde | Como |
|---|---|
| Navegador integrado | Redimensionar a janela ou usar a opção de tamanho, se a plataforma tiver |
| Chrome ou Edge no computador | Ferramentas do desenvolvedor, modo de dispositivo; escolher um aparelho da lista |
| Playwright | Lista de aparelhos (`devices`) e `viewport` no teste ou no `codegen` ([Emulation](https://playwright.dev/docs/emulation)) |
| Aparelho de verdade | Melhor prova; anote modelo e navegador na entrega |

## Print
- Um print por achado, mostrando a mensagem ou o problema e o endereço da página quando der.
- Página longa: print da página inteira; no Playwright, `page.screenshot({ fullPage: true })` ([Screenshots](https://playwright.dev/docs/screenshots)).
- Nome do arquivo com o número do caso do roteiro: `caso-04-email-invalido.png`.
- Antes de anexar: conferir se não aparece dado pessoal real, token na barra de endereço ou chave na tela.

## Gravar os passos
Quando o caminho é longo ou o erro é difícil de descrever:
- `npx playwright codegen <endereço>` abre um navegador e grava os cliques como código de teste ([Codegen](https://playwright.dev/docs/codegen)). O código gravado ajuda o `relato-bug` e pode virar teste automático de regressão.
- Gravação de vídeo da tela, se a plataforma permitir, sem áudio e sem dado pessoal.

## Rede lenta e offline
As ferramentas do desenvolvedor do Chrome e do Edge têm opção para simular rede lenta e ficar offline na aba de rede. Use para os casos "sem conexão ou lenta" de [casos-de-erro.md](casos-de-erro.md).

## Navegadores
- O mínimo é o navegador que o projeto define como principal. Sem definição, um baseado em Chromium e anotar "outros navegadores não testados".
- Projeto com público grande no iPhone: pedir teste no Safari (aparelho real ou serviço que a empresa já usa).

# Conferir no ar

Três perguntas, nesta ordem. A prova é a saída real, colada como saiu.

## 1. O endereço responde?
```
curl -sI https://<domínio>/
```
- Esperado: primeira linha com `200` (ou o redirecionamento que já existia antes, como `301` para `https`).
- `5xx`: o servidor ou a aplicação falhou. Vá para a volta.
- `404` na página inicial: pasta publicada errada ou build sem a página. Vá para a volta.
- Sem resposta: conferir DNS e certificado com o DevOps antes de mexer de novo.

Para um endereço que demora a subir (build no servidor), repita com pausa, poucas vezes, e anote quantas tentativas fez.

## 2. A versão nova está lá?
Uma destas, do mais forte para o mais fraco:
- Endpoint de versão do próprio app (`/versao`, `/health`, `/api/version`), se existir.
- Id ou commit do deploy na plataforma (painel ou `--format json` da CLI).
- Um texto ou elemento que só existe na versão nova.

Cache de CDN pode mostrar a versão antiga por um tempo. Confira com o endereço do deploy na plataforma antes de concluir que falhou.

## 3. O caminho principal funciona?
- Abrir no navegador integrado o fluxo que mais importa para o cliente (comprar, agendar, enviar formulário) até o ponto que não gera efeito real.
- Não enviar pedido, pagamento ou e-mail de verdade para testar. Se o fluxo só termina com efeito real, pare antes e anote "não conferido até o fim".
- Olhar o console do navegador e o log da plataforma nos primeiros minutos.

## Prova na entrega
```
$ curl -sI https://<domínio>/
HTTP/2 200
...
Versão no ar: <id ou texto que prova>
Caminho principal: <o que foi feito e até onde>
```
Para velocidade e peso da página depois do deploy, use a skill `velocidade-e-rede`.

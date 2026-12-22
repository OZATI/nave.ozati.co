# Exemplo: landing page de uma oficina

> **Exemplo fictício.** A oficina, os textos, as notas e os prazos foram inventados para mostrar a forma. Não vieram de um projeto real.

## Pedido
"A Oficina Exemplo quer uma página para divulgar a revisão de bicicletas, com formulário de orçamento que chegue no e-mail da oficina."

## Passo 1, pedido fechado
| Item | Resposta |
|---|---|
| Páginas | Uma só: início, com seções Serviços, Como funciona, Orçamento, Onde estamos |
| Textos | Serviços e endereço: recebidos. "Como funciona": faltando. Preços: a pessoa pediu para não mostrar |
| Imagens | 3 fotos da oficina, recebidas |
| Formulário | Nome, telefone, modelo da bicicleta, mensagem → e-mail da oficina |
| Idiomas | Só português |
| Hospedagem | A que a oficina já paga, que serve site estático |

## Passo 2, forma
HTML e CSS puros (uma página, texto muda pouco). Formulário pelo serviço de formulário que a hospedagem já oferece, com a conta da oficina. Aprovado pela pessoa.

## Entrega
**Site:** Oficina Exemplo · 1 página · forma: HTML puro
**Formulário:** nome, telefone, modelo, mensagem → e-mail da oficina · envio de teste: chegou (fictício)
**Conferência:** acessibilidade ok, exceto contraste do botão "Pedir orçamento" corrigido no mesmo PR · Lighthouse no celular: notas anotadas no PR (fictício) · links ok
**Textos faltando:** seção "Como funciona" (marcador visível na página)
**Prints:** celular e computador, anexos
**O que não conferi:** publicação no domínio da oficina (fica com o Deploy); Safari.

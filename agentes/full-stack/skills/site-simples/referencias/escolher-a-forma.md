# Escolher a forma do site

Escolha a forma mais simples que resolve. Cada peça a mais é algo para atualizar, pagar ou consertar depois.

| Situação | Forma | Por quê |
|---|---|---|
| Uma a poucas páginas, texto muda pouco, sem formulário | HTML e CSS puros | Nada para instalar nem atualizar; abre em qualquer hospedagem estática |
| Várias páginas com partes repetidas (menu, rodapé) ou blog | Gerador de site estático que a empresa já usa | Evita copiar o menu em cada página; o resultado continua estático |
| Formulário de contato | Site estático + um ponto que recebe o envio (abaixo) | O site continua estático; só o envio precisa de servidor |
| Pessoa quer editar textos sozinha toda semana | Conversar com a pessoa e o Tech Lead antes: gerenciador de conteúdo é outra conversa | Editor visual traz conta, atualização e custo |
| Login, área de cliente, painel | Não é site simples: skill `fatia-completa` | |

## Para onde vai o formulário
| Opção | Quando | Cuidados |
|---|---|---|
| Serviço de formulário que a empresa já usa ou que a hospedagem oferece | Site totalmente estático | Conta da empresa, chave no painel do serviço, ler os termos e onde os dados ficam guardados |
| Backend leve da própria empresa (uma rota) | A empresa já tem servidor, ou precisa gravar o contato num sistema | Seguir as skills `api` e `integracao` do Backend |
| Só um link de e-mail ou WhatsApp, sem formulário | Pouco contato e a pessoa prefere | Mais simples de todas; pergunte antes de construir formulário |

Serviço pago, conta nova ou dado de cliente guardado em empresa de fora: só com ok da pessoa.

## Hospedagem
É decisão da pessoa com o Deploy. Para referência: o GitHub Pages é um serviço de hospedagem de site estático que publica HTML, CSS e JavaScript direto de um repositório. Site estático também roda na hospedagem que a empresa já paga.

## Fontes
- [GitHub Pages, What is GitHub Pages?](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), conferido em 12/12/2026.

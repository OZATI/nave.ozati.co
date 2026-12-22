---
name: site-simples
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Faz um site pequeno de páginas fixas (landing page, site institucional, página de evento), com ou sem formulário de contato, leve, acessível e fácil de manter. Use quando pedirem uma landing page, um site institucional de poucas páginas, uma página de captação com formulário, ou trocar um site parado por algo mais simples.
---

# Site simples · skill do Full stack

Um site simples é um conjunto pequeno de páginas que mostram a empresa e, às vezes, recebem um contato por formulário. A palavra que guia é **menos peças**: HTML e CSS primeiro, JavaScript só onde a página precisa reagir, e um único ponto que recebe o formulário.

## Quando usar
- Landing page de produto, serviço ou evento.
- Site institucional de até umas poucas páginas (início, sobre, serviços, contato).
- Página com formulário de contato, inscrição ou orçamento.

Não é esta skill: sistema com login, cadastro ou painel (use `fatia-completa`); loja com carrinho e pagamento (Tech Lead decide a stack); identidade visual (Design).

## Regras
- O texto e as imagens vêm da pessoa ou foram aprovados por ela. Preço, prazo, depoimento e número nunca são inventados; sem o dado, a página mostra um marcador visível para a pessoa preencher.
- HTML semântico: um `h1` por página, títulos em ordem, `nav`, `main`, `footer`, botão que é botão e link que é link.
- Toda imagem tem texto alternativo (ou `alt=""` se é só enfeite) e tamanho definido.
- Formulário: cada campo com rótulo, validação no navegador para ajudar e a mesma validação no servidor que recebe.
- Formulário pede só o dado que vai ser usado, diz para que serve e quem recebe (LGPD, art. 6º, III).
- A chave do serviço que recebe ou envia o formulário mora em variável de ambiente ou no painel do serviço, nunca no HTML nem no JavaScript da página.
- Site com dois idiomas segue a skill compartilhada [traducao-pt-en](../../../../skills/traducao-pt-en/SKILL.md).
- Publicar, apontar domínio e ligar o formulário em produção é com o Deploy, depois do ok da pessoa.

## Passo a passo
1. **Fechar o pedido.** Anotar páginas, seções de cada página, textos e imagens que a pessoa já tem, o que o formulário pede e para onde vai, idiomas, onde vai hospedar e o prazo.
   **Pronto quando:** existe a lista de páginas e seções, cada texto está marcado como "recebido" ou "faltando", e o destino do formulário está definido.
2. **Escolher a forma.** Seguir [escolher-a-forma.md](referencias/escolher-a-forma.md): HTML puro, gerador de site estático que a empresa já usa, ou backend leve para o formulário.
   **Pronto quando:** a forma escolhida e o motivo estão anotados, e a pessoa aprovou se entrar ferramenta ou serviço novo.
3. **Montar a estrutura.** Páginas com HTML semântico e o texto real (ou marcador visível onde falta). CSS simples, primeiro para o celular.
   **Pronto quando:** todas as páginas abrem no navegador integrado, a navegação leva a todas, e não há texto de enchimento ("lorem ipsum") sem marcação.
4. **Fazer o formulário, se houver.** Seguir [formulario.md](referencias/formulario.md): rótulos, mensagens de erro, validação dos dois lados, proteção simples contra robôs, aviso de privacidade, mensagem de sucesso.
   **Pronto quando:** um envio de teste chegou ao destino combinado, um envio com campo inválido mostra o erro ao lado do campo, e o envio vazio é recusado também no servidor.
5. **Conferir.** Rodar a lista de [conferencia-final.md](referencias/conferencia-final.md): acessibilidade, peso, celular e computador, links, título e descrição de cada página.
   **Pronto quando:** cada item da lista está "ok" ou com o motivo de não estar, e a nota do Lighthouse de cada página está anotada como medida, sem arredondar.
6. **Entregar para revisão.** PR pela skill compartilhada [github-estrutura](../../../../skills/github-estrutura/SKILL.md), com prints no celular e no computador. O QA confere; o Deploy publica depois do ok da pessoa.
   **Pronto quando:** o PR está aberto com prints, resultado da conferência e a lista de textos que ainda faltam.

## Entrega
```markdown
**Site:** <nome> · <n> páginas · forma: <HTML puro | gerador X | backend leve>
**Formulário:** <campos> → <destino>  ·  envio de teste: <chegou | não testado, motivo>
**Conferência:** acessibilidade <ok/pendências> · Lighthouse <notas medidas por página> · links <ok>
**Textos faltando:** <lista, ou "nenhum">
**Prints:** celular e computador, anexos
**O que não conferi:** <ex.: domínio e e-mail em produção, navegador Safari>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/escolher-a-forma.md](referencias/escolher-a-forma.md) | No passo 2, para escolher entre HTML puro, gerador estático e backend leve |
| [referencias/formulario.md](referencias/formulario.md) | No passo 4, para montar e testar o formulário |
| [referencias/conferencia-final.md](referencias/conferencia-final.md) | No passo 5, lista de conferência antes do PR |
| [exemplos/landing-oficina.md](exemplos/landing-oficina.md) | Para ver um pedido fechado e a entrega no formato certo |

## Fora do escopo
- Logotipo, paleta e identidade visual: Design.
- Texto de venda do zero: a pessoa ou o astronauta de conteúdo; aqui só se organiza e revisa.
- Publicar, domínio, DNS e certificado: Deploy.
- Otimização de busca avançada e anúncios.
- Efeitos pesados (3D, vídeo de fundo): ver a skill compartilhada [velocidade-e-rede](../../../../skills/velocidade-e-rede/SKILL.md) antes de aceitar.

## Fontes
Conferidas em 12/12/2026.
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/), Recomendação do W3C: critérios 1.1.1, 1.4.3, 2.1.1, 2.4.7, 2.5.8, 3.3.1 e 3.3.2.
- [W3C WAI, Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/): conferência rápida de acessibilidade.
- [MDN, Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation) e [MDN, elemento form](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form).
- [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) e [PageSpeed Insights](https://pagespeed.web.dev/).
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages): hospedagem de site estático.
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 6º, III.
- Livro do Full stack: *The Pragmatic Programmer* (Hunt e Thomas), simplicidade e não se repetir.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: menos peças, HTML semântico, formulário validado dos dois lados, conferência de acessibilidade e peso, exemplo fictício |

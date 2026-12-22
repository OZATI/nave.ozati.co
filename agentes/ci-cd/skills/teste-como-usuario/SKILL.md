---
name: teste-como-usuario
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Escreve testes que abrem o app, clicam e digitam como uma pessoa, e liga esses testes no CI. Use quando surgir uma tela nova, quando um fluxo importante (login, compra, cadastro) não tem teste, ou quando um bug de tela voltou depois de corrigido.
---

# Teste como usuário

Um teste que faz o que uma pessoa faria: abre a tela, procura o botão pelo nome que aparece, clica, digita e confere o que aparece de volta. A palavra que guia esta skill é **visível**: o teste só usa o que a pessoa vê (texto, papel do elemento, rótulo), nunca o miolo do código.

## Quando usar
- Toda tela nova ou fluxo novo, antes do merge.
- Fluxo que dá dinheiro ou bloqueia o uso (login, cadastro, pagamento) sem teste.
- Bug de tela que voltou: primeiro um teste que reproduz, depois a correção.

Não é esta skill: decidir **o que** testar e com que prioridade (QA diz), nem teste de unidade de uma função (astronauta do código).

## Regras
- Escolha a ferramenta pela plataforma, nesta ordem: web com Playwright; Android e iOS com Maestro; React Native com Detox; o resto com Appium ou a ferramenta nativa. Tabela completa em `guias/FLUXO-DEV.md` (raiz do repositório).
- Ache elementos pelo que a pessoa vê: papel e nome (`getByRole`), texto, rótulo. Use `id` de teste só quando não houver nome visível.
- Use esperas que tentam de novo até aparecer (asserção que espera). Pausa fixa (`sleep`) só como último recurso, anotada.
- Cada teste começa do zero: dados, login e estado próprios. Um teste não depende de outro ter rodado antes.
- Simule serviços de terceiros que você não controla (pagamento, mapa, e-mail).
- Use conta e dado de teste, criados para isso. Dado de cliente real fica fora.
- Guarde rastro da falha (trace, vídeo, print) como artefato do CI; esses arquivos podem conter dados sensíveis, então ficam só no CI do projeto.
- Mostre a saída real do teste; sem rodada, diga "não rodei".

## Passo a passo
1. **Escrever o roteiro da pessoa.** Em frases curtas: quem é, o que quer fazer, o que clica, o que digita e o que deve ver no fim. Pegar do critério de pronto da issue ou perguntar ao QA.
   **Pronto quando:** o roteiro tem de 3 a 10 passos e termina numa frase "deve ver ...", aprovada pelo QA ou pela pessoa que pediu.
2. **Escolher a ferramenta.** Pela plataforma e pelo que o projeto já usa. Abrir a referência: [playwright-web.md](referencias/playwright-web.md), [maestro-mobile.md](referencias/maestro-mobile.md) ou [appium-e-nativos.md](referencias/appium-e-nativos.md).
   **Pronto quando:** a ferramenta está anotada com o motivo e o comando de rodar funciona no computador (um teste vazio ou o exemplo da ferramenta passa).
3. **Gravar o esqueleto.** Usar o gravador da ferramenta (Playwright `codegen`, Maestro Studio) para pegar os nomes dos elementos, e reescrever à mão no padrão do projeto.
   **Pronto quando:** o arquivo de teste tem um passo por linha do roteiro, com seletores pelo nome visível.
4. **Ver falhar, ver passar.** Rodar contra a tela. Se a tela ainda não existe ou o bug ainda está lá, o teste precisa falhar pelo motivo certo. Depois da correção, precisa passar.
   **Pronto quando:** há a saída real de uma rodada que falhou pelo motivo esperado (quando cabe) e de uma que passou.
5. **Rodar três vezes seguidas.** Para pegar teste instável antes de ele chegar no CI.
   **Pronto quando:** passou 3 de 3. Se falhou alguma, a causa está anotada e corrigida (espera, dado compartilhado, animação).
6. **Ligar no CI.** Acrescentar o job ao pipeline (skill `pipeline-minimo`), com instalação da ferramenta, rodada e envio do relatório como artefato, mesmo quando falha.
   **Pronto quando:** o job rodou no PR, o relatório aparece como artefato e o check está verde.
7. **Entregar.** PR com o roteiro, o arquivo de teste e o link da rodada.
   **Pronto quando:** o PR está aberto e o QA foi marcado para revisar.

## Entrega
```
Fluxo: <nome do fluxo>  · Plataforma: <web/Android/iOS/desktop>  · Ferramenta: <nome>
Roteiro: <passos em uma linha cada>
Arquivo: <caminho do teste>
Rodadas locais: <3/3 passou ou o que falhou>
CI: <link da rodada> · relatório em <nome do artefato>
O que não conferi: <ex.: só Chromium; iPhone físico; tela pequena>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/playwright-web.md](referencias/playwright-web.md) | Web, ou desktop com versão web |
| [referencias/maestro-mobile.md](referencias/maestro-mobile.md) | Android e iOS |
| [referencias/appium-e-nativos.md](referencias/appium-e-nativos.md) | Quando Maestro não serve, React Native com Detox, nativo e desktop |
| [exemplos/login-ficticio.md](exemplos/login-ficticio.md) | Para ver roteiro, teste e entrega preenchidos |

## Fora do escopo
- Teste de carga, desempenho e segurança.
- Teste de unidade e de integração de código.
- Rodar em fazenda de aparelhos paga (nuvem): só com conta da pessoa e ok para gastar.
- Assinatura e publicação de app nas lojas (Deploy).
- Revisar a tela em si: UX revisa antes do teste.

## Fontes
- Playwright, introdução e requisitos: https://playwright.dev/docs/intro
- Playwright, boas práticas: https://playwright.dev/docs/best-practices
- Playwright no CI: https://playwright.dev/docs/ci-intro
- Licença do Playwright (Apache-2.0): https://github.com/microsoft/playwright
- Maestro CLI: https://docs.maestro.dev/maestro-cli
- Licença do Maestro (Apache-2.0): https://github.com/mobile-dev-inc/Maestro
- Appium, instalação: https://appium.io/docs/en/latest/quickstart/install/
- Licença do Appium (Apache-2.0): https://github.com/appium/appium
- Detox (MIT): https://wix.github.io/Detox/
- Testes Android: https://developer.android.com/training/testing
- XCTest (iOS): https://developer.apple.com/documentation/xctest
- Livro: *Continuous Delivery* (Humble, Farley, 2010), em `../../AGENTE.md`.
- Formato inspirado nas skills de Matt Pocock, https://github.com/mattpocock/skills (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 7 passos com critério de pronto, referências para Playwright, Maestro, Appium e nativos, e exemplo fictício |

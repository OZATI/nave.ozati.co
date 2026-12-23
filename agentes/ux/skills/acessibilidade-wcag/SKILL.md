---
name: acessibilidade-wcag
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Revisa uma tela ou um design pela WCAG 2.2 nível AA (contraste, cor, tamanho de toque, foco visível, ordem de leitura, texto ampliado) e deixa anotado o que o Frontend precisa construir. Use quando uma tela for aprovada, antes de entregar um layout ao Frontend, quando alguém disser "não consigo ler" ou "não acho onde estou com o teclado", ou ao mudar cores e tamanhos.
---

# Acessibilidade WCAG

Esta skill confere se uma tela pode ser usada por quem enxerga pouco, não distingue cores, usa só o teclado ou ouve a página com um leitor de tela, seguindo a norma internacional WCAG 2.2. A palavra que guia é **percebível**: tudo o que importa na tela precisa ser visto, ouvido e alcançado de mais de um jeito.

## Quando usar
- Antes de aprovar uma tela ou um layout (é a trava final do UX).
- Marca, cor ou tipografia mudou.
- Reclamação de leitura, de toque errado ou de navegação por teclado.

**Quando não é esta skill:** conferir o **código** antes do PR (HTML semântico, atributos, nome acessível, teste automático) é a skill `acessibilidade` do Frontend, em `../../../frontend/skills/acessibilidade/`. Esta aqui decide **o que** a tela precisa ter e anota no design; a do Frontend confere **se o código entrega**. Montar a paleta do zero é a `paleta-de-cores`; usabilidade geral é a `heuristicas`.

## Regras
- Usar a WCAG 2.2, nível AA, como meta padrão; nível AAA só quando o cliente pedir.
- Medir contraste com número, nunca a olho: ferramenta do navegador ou o script `../paleta-de-cores/scripts/contraste.py`.
- Testar na tela real quando ela existir: teclado, zoom de 200% e largura de celular.
- Dar sempre um segundo sinal além da cor (texto, ícone, sublinhado, forma).
- Anotar no design o que não aparece na imagem: ordem do foco, texto alternativo, títulos, rótulos e mensagens de erro.
- Citar o critério da WCAG (número e nome) em cada problema, para o Frontend achar a regra.
- Chamar pessoas com deficiência para o teste quando o projeto permitir (ver `teste-com-usuario`).

## Passo a passo
1. **Fechar o escopo.** Tela ou fluxo, aparelho, nível pedido (AA padrão) e se existe tela real ou só o design.
   **Pronto quando:** escopo, aparelho e nível estão escritos, e está dito se haverá teste na tela real.
2. **Contraste e cor.** Listar cada par texto e fundo, ícones, bordas de campo e foco. Medir: texto normal 4,5:1, texto grande 3:1, componentes e gráficos 3:1. Procurar informação dada só por cor e ver a tela no simulador de daltonismo do navegador. Detalhes em [criterios-de-design.md](referencias/criterios-de-design.md).
   **Pronto quando:** todo par tem a razão medida e a marca passa ou reprova, e toda informação por cor tem um segundo sinal ou virou problema.
3. **Tamanho, zoom e espaço.** Conferir alvos de toque (mínimo 24 por 24 px CSS ou espaço suficiente em volta), texto ampliado a 200% e a tela com 320 px de largura sem rolagem para os lados.
   **Pronto quando:** cada alvo pequeno, texto cortado ou rolagem lateral está anotado com o lugar.
4. **Teclado e foco.** Na tela real, usar só Tab, Shift+Tab, Enter, Espaço e setas. Conferir se o foco aparece sempre, segue a ordem de leitura, não fica escondido atrás de barra fixa e não prende a pessoa.
   **Pronto quando:** o caminho do foco foi percorrido até o fim e cada falha está anotada; sem tela real, a ordem do foco está desenhada no design.
5. **Estrutura e textos.** Marcar no design: títulos e seus níveis, rótulo visível de cada campo, mensagem de erro em texto perto do campo, texto alternativo de cada imagem que informa (ou "decorativa") e o idioma da página. Usar o modelo de [anotacoes-para-o-frontend.md](referencias/anotacoes-para-o-frontend.md).
   **Pronto quando:** toda imagem, campo e título da tela tem anotação.
6. **Movimento e tempo.** Procurar animação, carrossel automático, piscar ou limite de tempo. Cada um precisa de pausa ou de versão sem movimento.
   **Pronto quando:** cada item em movimento tem controle anotado ou virou problema.
7. **Entregar.** Problemas em ordem de gravidade, com critério da WCAG, sugestão e as anotações para o Frontend.
   **Pronto quando:** a pessoa recebeu a entrega e o Frontend tem as anotações no arquivo de design ou no PR.

## Entrega
```markdown
## Acessibilidade WCAG 2.2 AA: <tela>, <data>
Base: <tela real | só design> · Aparelho: <...> · Avaliado por: <quem>

| # | Critério WCAG | Onde | Problema | Medida | Sugestão |
|---|---|---|---|---|---|

**Anotações para o Frontend:** <link ou bloco no modelo das anotações>
**O que não conferi:** <ex.: sem leitor de tela real; só o design, sem teclado; sem teste com pessoas com deficiência>
```
Esta revisão não é uma declaração de conformidade com a WCAG. Diga isso quando o cliente pedir "certificado".

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/criterios-de-design.md](referencias/criterios-de-design.md) | Nos passos 2 a 6, para ver o critério, o nível e o número exato |
| [referencias/anotacoes-para-o-frontend.md](referencias/anotacoes-para-o-frontend.md) | No passo 5, para anotar o que a imagem não mostra |
| [exemplos/tela-de-login.md](exemplos/tela-de-login.md) | Para ver uma entrega completa (caso fictício) |
| `../paleta-de-cores/scripts/contraste.py` | No passo 2, para medir contraste pela fórmula da WCAG |

## Fora do escopo
- Revisar o código, o HTML e os atributos (skill `acessibilidade` do Frontend).
- Auditoria formal com declaração de conformidade ou laudo para lei e licitação.
- Legendas, audiodescrição e transcrição de vídeo: a skill só aponta que faltam.
- Documentos PDF e aplicativos nativos fora do navegador.

## Fontes
Consultadas em 12/12/2026.
- [Web Content Accessibility Guidelines (WCAG) 2.2, W3C](https://www.w3.org/TR/WCAG22/): Recomendação publicada em 12/12/2024; critérios, níveis e números citados.
- [Understanding SC 1.4.3 Contrast (Minimum), W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): texto grande (18 pt, ou 14 pt em negrito) e razão não arredondada.
- [Understanding SC 2.5.8 Target Size (Minimum), W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [Tips for Designing, W3C WAI](https://www.w3.org/WAI/tips/designing/) e [Easy Checks, W3C WAI](https://www.w3.org/WAI/test-evaluate/preliminary/): revisões rápidas para quem desenha.
- [Chrome DevTools: emular deficiências de visão](https://developer.chrome.com/docs/devtools/rendering/apply-effects) e [contraste no DevTools](https://developer.chrome.com/docs/devtools/accessibility/contrast).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: revisão de tela e design pela WCAG 2.2 AA, com anotações para o Frontend |

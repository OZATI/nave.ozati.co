---
name: componente
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Cria ou altera um componente de interface (botão, campo, cartão, modal, lista) copiando o padrão que o projeto já usa, com todos os estados, HTML nativo e teste pelo comportamento. Use quando uma tela nova precisar de uma peça que ainda não existe, quando houver dois componentes fazendo a mesma coisa ou quando o UX entregar um design para virar código.
---

# Componente

Esta skill transforma um pedaço de tela em uma peça de código reutilizável que se parece e se comporta como o resto do projeto. A palavra que guia é **vizinho**: antes de escrever, olhe o componente mais parecido que já existe e siga o jeito dele.

## Quando usar
- Tela nova que precisa de uma peça que o projeto ainda não tem.
- Design do UX pronto para virar código.
- Dois ou mais componentes fazendo a mesma coisa de jeitos diferentes.

**Quando não é esta skill:** o checklist de acessibilidade do código antes do PR é a skill `acessibilidade`; página lenta é a `desempenho-web`; textos em dois idiomas são a `traducao-pt-en`.

## Regras
- Procurar antes de criar: se o design system ou a biblioteca do projeto já tem a peça, usar ou estender.
- Seguir o projeto: framework, pasta, nome de arquivo, estilo (CSS, módulo, utilitário) e testes iguais aos do vizinho.
- Começar pelo elemento HTML nativo certo (`button`, `a`, `label`, `input`, `dialog`); ARIA só quando o nativo não resolve.
- Usar os tokens de cor, espaço e tipografia do projeto; cor solta no código só com motivo anotado.
- Desenhar e construir todos os estados: normal, passar o mouse, foco, pressionado, desabilitado, carregando, erro e vazio, quando fizerem sentido.
- Testar pelo comportamento que a pessoa vê (o que aparece, o que acontece no clique), não pelos detalhes de dentro.
- Manter o componente burro quando der: recebe dados e avisa eventos; busca de dados fica na tela.
- PR pequeno, com print antes e depois em celular e computador.

## Passo a passo
1. **Entender o pedido.** Ler a tarefa e o design. Anotar onde o componente vai aparecer, o que recebe, o que faz e os estados que o design mostra.
   **Pronto quando:** há uma lista de entradas, eventos e estados, e os estados que o design não mostra estão perguntados ao UX.
2. **Achar o vizinho.** Buscar no projeto (busca, não leitura inteira) o componente mais parecido e o design system. Anotar framework, pasta, nomes, estilo e onde ficam os testes.
   **Pronto quando:** o caminho do vizinho e as convenções estão anotados, ou está confirmado que não há peça parecida.
3. **Desenhar a interface.** Escrever as propriedades (nome, tipo, padrão) e os eventos, no idioma e estilo do projeto. Ver [estados-e-interface.md](referencias/estados-e-interface.md).
   **Pronto quando:** a interface está escrita e cada estado do passo 1 tem como ser mostrado por ela.
4. **Escrever o teste primeiro.** Um teste para o comportamento principal (ex.: "ao clicar, chama o evento de enviar"), no padrão de teste do vizinho. Rodar e ver falhar.
   **Pronto quando:** o teste existe e falha pelo motivo certo; se o projeto não tem testes, está anotado "sem testes no projeto" e o roteiro de teste manual do passo 6 fica mais completo.
5. **Construir.** HTML nativo primeiro, depois estilo com tokens, depois comportamento. Seguir [html-nativo-primeiro.md](referencias/html-nativo-primeiro.md). Rodar o teste até passar e acrescentar um teste por estado importante.
   **Pronto quando:** os testes passam e todos os estados aparecem numa página de exemplo ou no catálogo do projeto (Storybook ou similar, se houver).
6. **Ver no navegador.** Abrir no navegador integrado em largura de celular e de computador. Passar por cada estado, usar só o teclado e tirar prints.
   **Pronto quando:** há prints de celular e computador e o componente funciona só com teclado.
7. **Checar e abrir o PR.** Rodar a skill `acessibilidade`, o linter e os testes do projeto. Abrir PR pequeno com o que mudou, prints e o que não foi testado.
   **Pronto quando:** checklist, linter e testes passaram (saída colada no PR) e o PR está aberto esperando revisão.

## Entrega
Descrição do PR:
```markdown
## Componente <nome>
**O que é:** <uma frase> · **Onde aparece:** <telas>
**Interface:** <propriedades e eventos, em lista curta>
**Estados:** normal, foco, desabilitado, carregando, erro (prints abaixo)
**Testes:** <comando e resultado>
**Acessibilidade:** checklist da skill `acessibilidade`: <resultado>
**Prints:** <celular> <computador>
**O que não testei:** <ex.: Safari; leitor de tela real; tema escuro>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/estados-e-interface.md](referencias/estados-e-interface.md) | No passo 3, para desenhar propriedades, eventos e estados |
| [referencias/html-nativo-primeiro.md](referencias/html-nativo-primeiro.md) | No passo 5, para escolher o elemento certo |
| [exemplos/campo-de-cep.md](exemplos/campo-de-cep.md) | Para ver um componente do pedido ao PR (caso fictício) |

## Fora do escopo
- Criar ou trocar o design system ou a biblioteca de componentes.
- Gerência de estado global, rotas e arquitetura de dados (Tech Lead).
- API e banco de dados (Backend).
- Decidir o visual: o design vem do UX ou do design system.

## Fontes
Consultadas em 12/12/2026.
- [MDN, elemento button](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button) e [elemento label](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label).
- [ARIA Authoring Practices Guide, Read Me First, W3C](https://www.w3.org/WAI/ARIA/apg/practices/read-me-first/): "No ARIA is better than Bad ARIA".
- [ARIA Authoring Practices Guide, W3C](https://www.w3.org/WAI/ARIA/apg/): padrões de componentes como abas, menu e modal.
- [Optimize CLS, web.dev](https://web.dev/articles/optimize-cls): largura e altura em imagem e vídeo para não empurrar a tela.
- Testar pelo comportamento na interface pública e começar pelo teste que falha vêm da skill [tdd](https://github.com/mattpocock/skills/tree/main/skills/engineering/tdd) de Matt Pocock (MIT), resumidas com as nossas palavras.
- Livros do AGENTE.md do Frontend: *Inclusive Design Patterns* (Heydon Pickering) e *CSS: The Definitive Guide* (Eric A. Meyer, Estelle Weyl).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: vizinho primeiro, interface e estados, teste pelo comportamento, HTML nativo |

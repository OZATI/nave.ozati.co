---
name: hierarquia-de-texto
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Organiza os textos de uma tela (títulos, subtítulos, corpo, legendas e botões) com tamanho, peso e espaço para que a pessoa saiba o que ler primeiro e ache o que procura passando o olho. Use quando uma tela tiver muito texto, quando "tudo parece igual", quando ninguém lê o aviso importante ou ao definir a escala de tipografia de um produto.
---

# Hierarquia de texto

Esta skill arruma os textos de uma tela para que a pessoa entenda o assunto em poucos segundos, passando o olho, sem precisar ler tudo. A palavra que guia é **varredura**: na web as pessoas mais varrem do que leem, então títulos, começo das frases e espaços fazem o trabalho pesado.

## Quando usar
- Tela com muito texto: termos, ajuda, página de produto, painel com muitos números.
- "Tudo parece igual" ou "ninguém viu o aviso".
- Definir ou revisar a escala de tipografia do produto (tamanhos, pesos, espaços).

**Quando não é esta skill:** cores e contraste são da `paleta-de-cores`; problemas de uso da tela (fluxo, erro, navegação) são da `heuristicas`. Escrever o conteúdo do zero é de quem cuida do texto; aqui se organiza e se corta o que já existe.

## Regras
- Uma ideia principal por tela, dita no título.
- Usar no máximo 3 tamanhos de texto por tela (grande, médio, pequeno) e no máximo 2 elementos grandes, como recomenda a NN/g.
- Criar diferença com tamanho, peso e espaço antes de usar cor; cor sozinha não carrega hierarquia (nem acessibilidade).
- Agrupar pelo espaço: menos espaço entre o título e o seu texto, mais espaço entre um grupo e outro (lei da proximidade).
- Pôr o mais importante nos dois primeiros parágrafos e as palavras que informam no começo de cada título, item e link.
- Fazer a hierarquia visual bater com a estrutura: o que parece título é marcado como título, na ordem certa de níveis.
- Deixar o texto respirar: altura da linha por volta de 1,5 vez o tamanho da fonte no corpo, e nada quebra se a pessoa aumentar os espaços (WCAG 1.4.12).
- Usar a escala de tipografia do design system do cliente quando existir.

## Passo a passo
1. **Achar a mensagem.** Ler a tela e escrever em uma frase o que a pessoa precisa saber ou fazer aqui. Confirmar com quem pediu.
   **Pronto quando:** a frase está escrita e a pessoa concordou.
2. **Fazer o inventário.** Listar cada bloco de texto na ordem em que aparece, com tamanho, peso e espaço atuais. Marcar a importância de 1 (precisa ver) a 3 (pode procurar).
   **Pronto quando:** todo bloco da tela está na lista com a importância marcada.
3. **Teste de apertar os olhos.** Olhar a tela desfocada (apertando os olhos ou com desfoque leve na imagem). Anotar o que aparece primeiro e comparar com a importância do passo 2.
   **Pronto quando:** está escrito o que se vê primeiro, em segundo e em terceiro, e onde isso diverge da importância.
4. **Montar a escala.** Definir os níveis (título, subtítulo, corpo, legenda, rótulo de botão) com tamanho, peso, altura da linha e espaço antes e depois. Base em [escala-e-espacos.md](referencias/escala-e-espacos.md).
   **Pronto quando:** cada nível tem os 4 valores e são no máximo 3 tamanhos visíveis na tela.
5. **Reorganizar e cortar.** Aplicar a escala, subir o importante, quebrar parágrafo longo em lista, reescrever títulos para começar pela palavra que informa. Usar o roteiro de [texto-para-varrer.md](referencias/texto-para-varrer.md).
   **Pronto quando:** existe a versão nova (rascunho em HTML simples ou no design) ao lado da antiga.
6. **Conferir de novo.** Repetir o teste de apertar os olhos na versão nova. Conferir a ordem dos níveis de título (sem pular de nível 1 para nível 3) e aumentar o texto a 200% para ver se nada se sobrepõe.
   **Pronto quando:** o que aparece primeiro bate com a importância 1, e a ampliação não corta texto.
7. **Entregar.** Antes e depois, a escala em tabela e a lista de títulos com níveis para o Frontend.
   **Pronto quando:** a pessoa aprovou ou pediu ajuste.

## Entrega
```markdown
## Hierarquia de texto: <tela>, <data>
Mensagem da tela: <uma frase>

| Nível | Tamanho | Peso | Altura da linha | Espaço antes/depois | Marcação |
|---|---|---|---|---|---|

**Antes e depois:** <capturas ou links>
**Títulos em ordem:** nível 1 <...>; nível 2 <...>
**O que mudou no texto:** <cortes e reescritas, para quem cuida do conteúdo aprovar>
**O que não conferi:** <ex.: só computador; não testei com o texto traduzido>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/escala-e-espacos.md](referencias/escala-e-espacos.md) | No passo 4, para montar tamanhos, pesos e espaços |
| [referencias/texto-para-varrer.md](referencias/texto-para-varrer.md) | No passo 5, para reorganizar o texto |
| [exemplos/pagina-de-plano.md](exemplos/pagina-de-plano.md) | Para ver um antes e depois (caso fictício) |

## Fora do escopo
- Escolher ou licenciar fonte nova.
- Escrever conteúdo do zero, tom de voz e textos de marketing.
- Tradução (o Frontend tem a skill `traducao-pt-en`).
- Implementar o CSS (é do Frontend).

## Fontes
Consultadas em 12/12/2026.
- [Visual Hierarchy in UX: Definition, Nielsen Norman Group](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/): até 3 tamanhos, até 2 elementos grandes, agrupamento e teste de apertar os olhos.
- [F-Shaped Pattern of Reading on the Web, Nielsen Norman Group](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/): varredura, dois primeiros parágrafos, títulos, listas e palavras que informam.
- [WCAG 2.2, W3C](https://www.w3.org/TR/WCAG22/): 1.3.1 Informação e relações, 1.4.4 Redimensionar texto, 1.4.12 Espaçamento de texto, 2.4.6 Títulos e rótulos.
- [line-height, MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/line-height): valor sem unidade como forma preferida.
- [Laws of UX](https://lawsofux.com): lei da proximidade.
- Livro do AGENTE.md do UX: *Thinking with Type* (Ellen Lupton).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: mensagem da tela, teste de apertar os olhos, escala de até 3 tamanhos |

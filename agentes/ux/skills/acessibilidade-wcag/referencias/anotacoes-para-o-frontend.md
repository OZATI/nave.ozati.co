# Anotações para o Frontend

A imagem de uma tela não mostra a ordem do foco, o texto que o leitor de tela vai falar nem a mensagem de erro. Sem anotação, o Frontend adivinha. Este modelo vai junto do design (comentário no Figma, arquivo no PR ou bloco na entrega).

## Modelo
```markdown
### Anotações de acessibilidade: <tela>

**Título da página:** <texto do título da aba>
**Idioma:** pt-BR (trechos em outro idioma: <onde>)

**Títulos (em ordem):**
- Nível 1: <texto>
- Nível 2: <texto>

**Ordem do foco:** 1 <elemento> → 2 <elemento> → 3 ...
**Foco visível:** <como é o estado de foco: cor, espessura, contraste medido>

**Imagens:**
| Imagem | Texto alternativo | Decorativa? |
|---|---|---|

**Campos:**
| Campo | Rótulo visível | Instrução | Mensagem de erro (texto) |
|---|---|---|---|

**Botões só com ícone:** <ícone → nome que o leitor de tela fala>
**Avisos que surgem sozinhos:** <ex.: "Salvo", carrinho atualizado: precisam ser anunciados>
**Movimento:** <o que anima e como fica com "reduzir movimento">
```

## Como escrever bem
- Texto alternativo diz a função ou a informação da imagem, não "imagem de". Foto só decorativa: "decorativa".
- Rótulo de campo fica visível, fora do campo. Texto de exemplo dentro do campo some quando a pessoa digita e não serve de rótulo.
- Mensagem de erro diz o que houve e como corrigir ("Digite o CEP com 8 números"), não só "Campo inválido".
- Nome de botão com ícone é a ação ("Fechar", "Buscar"), não o desenho ("X", "lupa").
- Ordem do foco segue a leitura: de cima para baixo, da esquerda para a direita, salvo motivo anotado.

## Quem faz o quê
| UX (esta skill) | Frontend (skill `acessibilidade`) |
|---|---|
| Decide o texto, a ordem e o estado de foco | Transforma em HTML, atributos e CSS |
| Mede o contraste das cores escolhidas | Confere se o código usa essas cores e não outras |
| Testa a tela pronta com teclado e zoom | Roda o checklist de código e a ferramenta automática antes do PR |

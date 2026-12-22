# Funções e tokens

Uma paleta útil é uma tabela de funções. O Frontend transforma cada linha numa variável (token) e o código usa o nome, nunca o código da cor solto.

## Funções básicas
| Função | Token sugerido | Para que serve | Confere contra |
|---|---|---|---|
| Fundo | `cor-fundo` | Fundo da página | Todos os textos |
| Superfície | `cor-superficie` | Cartões, modais, menus | Textos que ficam em cima |
| Texto principal | `cor-texto` | Corpo do texto e títulos | Fundo e superfície (4,5:1) |
| Texto secundário | `cor-texto-secundario` | Legendas, ajuda, datas | Fundo e superfície (4,5:1; não é exceção por ser "menos importante") |
| Borda | `cor-borda` | Contorno de campo e divisória | Fundo (3:1 quando a borda é o que mostra o campo) |
| Ação | `cor-acao` | Botão principal e links | Fundo, e o texto que fica sobre ela |
| Texto sobre ação | `cor-texto-acao` | Texto dentro do botão principal | `cor-acao` (4,5:1) |
| Foco | `cor-foco` | Contorno do item com foco | Fundo e cor do próprio item (3:1) |
| Sucesso, alerta, erro, informação | `cor-sucesso`, `cor-alerta`, `cor-erro`, `cor-info` | Mensagens e estados | Fundo; e sempre com texto ou ícone junto |
| Desabilitado | `cor-desabilitado` | Controle inativo | A WCAG não exige contraste de componente inativo; ainda assim, deixe legível o bastante para a pessoa saber que existe |

## Como nomear
- Nome pela função, em pt-BR, minúsculo e com hífen.
- Uma camada de tons da marca (`marca-500`, `marca-700`) pode existir por baixo; as telas usam só os tokens de função.
- Modo escuro troca o valor do token, não o nome. O código não muda.

## Sinais de paleta confusa
- Mais de uma cor fazendo a mesma função (dois azuis de link).
- A cor da ação também usada em enfeite: a pessoa não sabe o que é clicável.
- Vermelho usado para marca e para erro ao mesmo tempo.
- Texto secundário claro demais "porque fica mais elegante".

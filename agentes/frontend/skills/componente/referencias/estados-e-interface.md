# Estados e interface

## Estados que quase todo componente tem
| Estado | Pergunta | Como aparece |
|---|---|---|
| Normal | Como é parado? | Design base |
| Passar o mouse | Muda algo ao passar o mouse? | Só reforço; nada importante depende disso (no celular não existe) |
| Foco | Onde está o foco do teclado? | Contorno visível, com contraste (o UX define; ver `acessibilidade-wcag`) |
| Pressionado ou ativo | Responde ao toque? | Mudança rápida e leve |
| Desabilitado | Por que não pode usar? | Visual de inativo e, se der, o motivo em texto perto |
| Carregando | O que acontece enquanto espera? | Indicador e o controle bloqueado para não enviar duas vezes |
| Erro | O que deu errado e como corrigir? | Texto perto do elemento, não só cor |
| Vazio | E se não houver nada para mostrar? | Mensagem e, quando fizer sentido, uma ação ("Adicionar o primeiro") |
| Conteúdo longo | E se o texto for o dobro? | Quebra de linha ou corte com o texto completo acessível |

Peça ao UX o estado que o design não mostra. Não invente o visual.

## Desenhar a interface
- **Entradas (propriedades):** só o que muda de um uso para outro. Nome claro, tipo e valor padrão.
- **Eventos:** o componente avisa ("mudou", "enviou", "fechou"); quem usa decide o que fazer.
- **Conteúdo:** prefira receber o conteúdo (filhos, slots) a criar uma propriedade para cada texto.
- **Variações:** uma propriedade de variação (`variante="principal" | "secundario"`) em vez de vários booleanos que se contradizem.
- **Atributos nativos passam direto:** `id`, `name`, `disabled`, `aria-*` chegam ao elemento HTML de dentro.

## Testar pelo comportamento
- O teste age como a pessoa: encontra pelo texto visível ou pelo nome acessível, clica, digita e confere o que aparece.
- O teste não confere classe CSS, estado interno nem função privada. Se mudar o jeito de construir e o comportamento ficar igual, o teste continua passando.
- Um teste por comportamento: "mostra o erro quando o CEP tem menos de 8 números".
- Use a biblioteca de teste que o projeto já usa; não traga outra.

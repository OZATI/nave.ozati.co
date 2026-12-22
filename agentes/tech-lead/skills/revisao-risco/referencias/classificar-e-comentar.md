# Classificar e comentar

## As três classes
| Classe | Quando | O que acontece com o PR |
|---|---|---|
| **Bloqueia** | Pode vazar dado, cobrar errado, apagar informação, abrir acesso indevido ou derrubar o sistema | Pedir mudança; não recomendar merge até corrigir |
| **Ajuste** | Risco real, mas pequeno ou improvável; ou falta um teste do caso de risco | Aprovar com ajustes; pode virar tarefa logo em seguida, com o ok do dono |
| **Sugestão** | Melhora, mas o PR já não piora nada | Aprovar; o autor decide |

Dúvida entre duas classes: escolha a mais alta e diga por quê. Quem decide no fim é a pessoa que aprova o PR.

## Recomendação final
- Algum **bloqueia**: pedir mudança.
- Só **ajuste** e **sugestão**: aprovar com ajustes.
- Só **sugestão** ou nada: aprovar.

## Como escrever cada comentário
1. Onde: `arquivo:linha`.
2. O que pode dar errado, em uma frase que uma pessoa não técnica entenda ("outro cliente consegue ver este pedido trocando o número na URL").
3. A prova: o trecho do código ou a saída do comando.
4. A correção proposta, curta.

Exemplo:
> **Bloqueia** · `pedidos/views.py:42` · Outro cliente consegue ver este pedido trocando o número na URL. A consulta busca só pelo `id`, sem conferir o dono. Proposta: filtrar também por `cliente=request.user` e adicionar um teste com dois clientes.

## Tom
- Fale do código, não da pessoa.
- Uma ideia por comentário.
- Elogie o que ficou bem feito numa área de risco; ajuda o autor a repetir.
- Não repita o código inteiro no comentário; cite a linha.

## Segredo encontrado
- Comente sem copiar o valor ("há uma chave de API escrita na linha 12").
- Peça para trocar a chave no serviço, porque ela já está no histórico do Git, mesmo que o PR seja corrigido.
- Avise a pessoa responsável fora do PR se o repositório for público.

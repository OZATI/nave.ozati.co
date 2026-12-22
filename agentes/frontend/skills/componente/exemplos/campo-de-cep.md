# Exemplo: campo de CEP

> **Caso fictício.** O projeto, os arquivos e os resultados foram inventados para mostrar o formato. Não vêm de um repositório real.

## Pedido
"Precisamos de um campo de CEP no checkout da Loja Exemplo que preenche o endereço."

## Passo 1, entradas, eventos e estados
- Entradas: `valor`, `obrigatorio`, `desabilitado`.
- Eventos: `aoMudar(cep)`, `aoCompletar(cep)` quando tiver 8 números.
- Estados do design: normal, foco, erro. Perguntados ao UX: carregando (enquanto busca o endereço) e desabilitado.

## Passo 2, vizinho
- Projeto em React, componentes em `src/componentes/`, um arquivo por componente e um `.test.tsx` ao lado.
- Vizinho: `CampoTelefone.tsx` (mesmo padrão de máscara e mensagem de erro).
- Estilo: módulos CSS com tokens de `src/estilos/tokens.css`.

## Passo 4, teste primeiro
"mostra 'Digite o CEP com 8 números' quando a pessoa sai do campo com 5 números": falhou (componente ainda não existe).

## Decisão de construção
- Busca do endereço fica na tela do checkout, não no campo (o campo só avisa `aoCompletar`).
- `input` com `inputmode="numeric"` e `autocomplete="postal-code"`, `label` visível "CEP", mensagem de erro em texto ligada ao campo.

## Entrega (descrição do PR)
## Componente CampoCep
**O que é:** campo de CEP com máscara e aviso quando completo · **Onde aparece:** checkout, etapa de entrega
**Interface:** `valor`, `obrigatorio`, `desabilitado`; eventos `aoMudar`, `aoCompletar`
**Estados:** normal, foco, erro, carregando, desabilitado (prints abaixo)
**Testes:** comando de teste do projeto: 4 testes do CampoCep passando
**Acessibilidade:** checklist da skill `acessibilidade`: sem pendências
**Prints:** celular e computador
**O que não testei:** Safari no iPhone; leitor de tela real (só a árvore de acessibilidade do DevTools)

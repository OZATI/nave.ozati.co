# Exemplo: tela de cadastro

> **Caso fictício.** A loja, a tela e os problemas abaixo foram inventados para mostrar o formato. Não vêm de um projeto real.

## Pedido
"Revisa a tela de cadastro da Loja Exemplo no celular. As pessoas abandonam no meio."

## Passo 1, escopo
- Tela: cadastro em 3 etapas (dados, endereço, senha).
- Público: quem compra pela primeira vez, pelo celular.
- Tarefa: criar a conta e voltar ao carrinho.
- Aparelho: celular.

## Entrega
## Heurísticas: cadastro da Loja Exemplo, 12/12/2026
Tarefa avaliada: criar conta e voltar ao carrinho · Aparelho: celular · Avaliado por: UX (agente)

| # | Gravidade | Heurística | Onde | Problema (efeito na pessoa) | Sugestão | Prova |
|---|---|---|---|---|---|---|
| 1 | 4 | 3 Controle e liberdade | Etapa 2, botão "voltar" do navegador | Ao voltar, a etapa 1 aparece vazia; a pessoa perde o que digitou | Guardar o que foi digitado entre as etapas | captura-01 |
| 2 | 3 | 9 Erros | Etapa 3, campo senha | A mensagem "Erro 422" não diz o que falta na senha | Mostrar as regras da senha antes de digitar e dizer qual faltou | captura-02 |
| 3 | 3 | 1 Estado do sistema | Botão "Criar conta" | Depois do toque nada muda por alguns segundos; a pessoa toca de novo | Desabilitar o botão e mostrar "Criando sua conta..." | captura-03 |
| 4 | 2 | 2 Mundo real | Etapa 2 | O campo se chama "Logradouro"; o público procura "Rua" | Rótulo "Rua ou avenida" | captura-04 |
| 5 | 1 | 8 Minimalista | Topo das 3 etapas | Banner de promoção empurra o formulário para baixo | Tirar o banner durante o cadastro | captura-05 |

**Funciona bem:** indicador "Etapa 2 de 3"; teclado numérico no CEP.
**Para testar com usuário:** se o público entende o motivo de pedir CPF na etapa 1.
**O que não conferi:** só celular; não testei com leitor de tela; nota de um avaliador só.

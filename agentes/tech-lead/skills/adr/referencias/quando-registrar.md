# Quando registrar um ADR

## Os três sinais
Escreva um ADR quando os três forem verdade:

| Sinal | Pergunta para conferir |
|---|---|
| Difícil de desfazer | Voltar atrás custaria dias de trabalho, migração de dados ou troca de contrato? |
| Estranho sem contexto | Alguém que chegar daqui a seis meses vai perguntar "por que fizeram assim?" |
| Houve escolha de verdade | Existia pelo menos uma outra opção séria que foi deixada de lado? |

Se um deles for "não", registre num comentário do PR ou no plano técnico. ADR demais vira ruído e ninguém lê.

## Bons candidatos
- Banco de dados, fila, cache, serviço de login, serviço de pagamento.
- Forma geral do sistema (um sistema só, vários serviços, onde fica cada parte).
- Como dois sistemas conversam (API, arquivo, evento) e o formato do dado.
- O que o sistema decidiu **não** fazer.
- Escolha que vai contra o óbvio, de propósito (por exemplo, não usar o ORM numa parte).
- Restrição que não aparece no código (lei, contrato, limite de um fornecedor).

## Maus candidatos
- Nome de variável, formatação, organização de pasta pequena.
- Escolha que se desfaz trocando uma linha.
- Algo que o próprio framework já decide.

## Decisão antiga que mudou
- Não apague nem reescreva o ADR antigo: ele mostra o que valia e por quanto tempo.
- Escreva um ADR novo com a nova decisão; nas opções, cite o caminho antigo e por que saiu.
- No antigo, mude só o status: `substituído por 0007`.

Há quem prefira apagar o ADR antigo e confiar no histórico do Git (é a escolha de Matt Pocock). Na NAVE mantemos o arquivo, como Nygard e Fowler sugerem, porque nem todo leitor sabe navegar no histórico do Git.

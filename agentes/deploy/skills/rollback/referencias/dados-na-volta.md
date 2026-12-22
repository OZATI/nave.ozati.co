# Dados na volta

Voltar o código é rápido. Voltar dados não é. Antes de voltar, responda às perguntas abaixo.

## Perguntas
1. **A versão nova mudou a estrutura do banco?** (migração: tabela nova, coluna nova, coluna apagada, tipo trocado)
   - Procure no PR da versão: pasta de migrações (`migrations/`, `database/migrations/`, `alembic/`, `prisma/migrations/`).
2. **A versão nova já gravou dados que a antiga não entende?** (formato novo de campo, status novo)
3. **Usuários enviaram arquivos ou fizeram pedidos entre o deploy e agora?**
4. **Existe backup de antes do deploy?** Onde, de que hora, e alguém já testou restaurar?

## O que fazer em cada caso
| Situação | Caminho |
|---|---|
| Nenhuma mudança de banco e nenhum dado novo | Voltar o código normalmente |
| Migração só **adicionou** coisas (tabela ou coluna nova, opcional) | Em geral a versão antiga ignora o que é novo. Voltar o código e deixar o banco; anotar para limpar depois. Confirmar com o Tech Lead |
| Migração **removeu ou mudou** coisas | Parar. Voltar só o código pode quebrar mais. Tech Lead e DevOps decidem: corrigir para a frente ou restaurar backup |
| Dados novos gravados no formato novo | Anotar o intervalo de horários afetado; a decisão de corrigir é do Tech Lead |
| Pedidos, pagamentos ou cadastros reais no intervalo | Nunca apagar. Listar e entregar ao responsável do negócio |

## Na entrega
Escreva o intervalo em que a versão com problema esteve no ar e o que pode ter sido gravado nele. Se não deu para conferir, diga: "dados gravados entre 14h10 e 14h25 não conferidos".

## Por que corrigir para a frente às vezes é melhor
Quando a volta do banco é arriscada, publicar uma correção pequena da versão nova (um PR mínimo, revisado e testado) pode ser mais seguro que voltar. Essa decisão é de uma pessoa, com o Tech Lead.

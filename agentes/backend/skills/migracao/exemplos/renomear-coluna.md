# Exemplo: renomear uma coluna em etapas

> **Exemplo fictício.** Projeto, tabela, números e saídas foram inventados para mostrar a forma. Não vieram de um projeto real.

## Pedido
"Na loja de exemplo, a coluna `clientes.fone` deve passar a se chamar `telefone`, para bater com a tela nova."

## Passo 1, estado atual
- Ferramenta: Django. Banco: PostgreSQL em produção e no teste local.
- Tamanho da tabela em produção: "não sei", pedido ao Deploy.

## Passo 2, classe
"Muda algo que o app lê": o app em produção lê `fone`. Renomear numa migração só quebraria a versão no ar durante o deploy. Plano em etapas:

| Etapa | PR | O que faz | Volta |
|---|---|---|---|
| 1 | Expandir | Cria `telefone`, aceita vazio | Apaga `telefone` |
| 2 | Gravar nos dois | App grava em `fone` e `telefone` | App anterior |
| 3 | Copiar | `RunPython` copia `fone` para `telefone` onde `telefone` está vazio | Limpa `telefone` |
| 4 | Ler da nova | App lê só `telefone` | App anterior |
| 5 | Contrair | Apaga `fone` | Recria `fone` e copia de `telefone` |

## Entrega da etapa 3
**Migração:** `0012_copia_fone_para_telefone.py`  ·  **Classe:** muda  ·  **Etapa:** 3 de 5
**Ida:** copia `fone` para `telefone` nas linhas em que `telefone` está vazio, em lotes.
**Volta:** limpa `telefone` nas linhas copiadas por esta migração  ·  **Perde dado na volta?** não, `fone` continua intacta.
**Teste ida, volta, ida:**
```
python manage.py migrate clientes            -> OK (saída fictícia)
python manage.py migrate clientes 0011       -> OK
python manage.py migrate clientes            -> OK
pytest                                       -> todos passaram (saída fictícia)
```
**Plano em produção:** depois do deploy da etapa 2 / Deploy roda / backup do dia conferido / contagem de `telefone` vazio cai para zero / voltar se a contagem não bater.
**O que não conferi:** tempo com o volume de produção (tamanho da tabela ainda não informado).

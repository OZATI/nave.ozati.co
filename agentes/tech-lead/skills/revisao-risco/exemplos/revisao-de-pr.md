# Exemplo: revisão de risco de um PR

> **Caso fictício.** O sistema, o PR e as saídas abaixo foram inventados para mostrar a forma. Nenhum dado vem de projeto real.

## Contexto
PR "Paciente marca consulta" da Clínica Exemplo (tarefa 3 do plano técnico, marcada com "revisão de risco"). Base: `main`.

## Passo 2, mapa
```
$ git diff main...HEAD | python3 scripts/mapear-risco.py
dados	agenda/models.py	-	nome do arquivo
dados	agenda/migrations/0002_consulta.py	-	nome do arquivo
# 2 arquivo(s) com sinal de risco, 3 sem sinal (para o QA)
sem-sinal	agenda/views.py	-	-
sem-sinal	agenda/templates/agenda/marcar.html	-	-
sem-sinal	agenda/static/agenda/marcar.css	-	-
```
O script não marcou `agenda/views.py`, mas a busca mostrou que ele grava a consulta e confere quem está logado. Entrou à mão nas áreas "dados" e "login": o script é um filtro para começar, não a revisão.

## Entrega

## Revisão de risco: PR "Paciente marca consulta", contra main
**Recomendação:** pedir mudança

| Classe | Área | Arquivo:linha | O que pode dar errado | Correção proposta |
|---|---|---|---|---|
| Bloqueia | dados | `agenda/views.py:58` | Dois pacientes clicando juntos podem marcar o mesmo horário: o código confere se está livre e grava em dois momentos separados | Gravar dentro de uma transação com trava na linha do horário; teste com duas marcações seguidas |
| Bloqueia | login | `agenda/views.py:73` | O cancelamento busca a consulta só pelo número; outro paciente poderia cancelar a consulta alheia | Filtrar também pelo paciente logado; teste com dois pacientes |
| Sugestão | dados | `agenda/migrations/0002_consulta.py:12` | O campo de observação aceita texto livre e pode receber dado de saúde sem necessidade | Avaliar com a gerente se o campo é preciso |

**Comandos rodados:**
- `pytest agenda/`: 12 testes, 12 passaram (saída fictícia para o exemplo).
- Busca por segredos: não rodei; o projeto não tem a ferramenta instalada.

**Para o QA (sem sinal de risco):** `agenda/templates/agenda/marcar.html`, `agenda/static/agenda/marcar.css`.

**O que não conferi:** não testei com dois navegadores ao mesmo tempo; não li o envio de e-mail de confirmação, que fica em outro módulo.

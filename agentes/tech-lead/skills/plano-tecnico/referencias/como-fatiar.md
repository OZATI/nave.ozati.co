# Como fatiar o trabalho

## Fatia vertical, não camada
Uma fatia atravessa tudo o que precisa para funcionar: tela, regra, banco e teste. No fim dela, alguém consegue ver ou testar algo novo.

| Em camada (evitar) | Em fatia vertical (preferir) |
|---|---|
| "Criar tabelas do banco" | "Cliente vê a lista de horários livres de um dia" |
| "Fazer a API" | "Cliente marca um horário e recebe a confirmação na tela" |
| "Fazer as telas" | "Atendente cancela um horário e ele volta a ficar livre" |

## Sinais de que a tarefa está grande demais
- Leva mais de meio dia.
- O título tem "e" ligando duas entregas.
- O critério de aceite tem mais de 4 itens.
- Precisa de mais de um astronauta ao mesmo tempo.

Corte por: um tipo de usuário por vez, o caminho feliz antes dos erros, um campo antes de todos, leitura antes de escrita.

## Ordem
1. **Arrumar antes** (refatorar o que atrapalha), se precisar. Pequeno e sem mudar o comportamento.
2. **Caminho mais fino de ponta a ponta** (o primeiro *tracer bullet*): o mínimo que liga tela, regra e dado.
3. **Engordar**: casos de erro, validações, mais campos.
4. **Acabamento**: textos, tradução, desempenho, documentação.

## Mudança que toca o sistema todo
Renomear algo usado em muitos lugares ou trocar uma biblioteca não cabe numa fatia vertical. Use três etapas: criar o jeito novo ao lado do antigo, migrar os usos em lotes pequenos, apagar o antigo. Cada lote é uma tarefa e deixa os testes passando.

## Modelo de tarefa
```markdown
### <#> <Resultado em uma frase, do ponto de vista de quem usa>
- **Critério de aceite:** <2 a 4 itens que dá para testar>
- **Depende de:** <#s ou "nada">
- **Astronauta e nível:** <ex.: Backend, Médio>
- **Risco:** <"revisão de risco" se mexe com login, pagamento, dados pessoais ou desempenho; senão "normal">
- **Tamanho:** <até meio dia; estimativa>
```

## Diagrama da ordem
```mermaid
flowchart LR
  T1[1 Arrumar módulo X] --> T2[2 Caminho fino]
  T2 --> T3[3 Casos de erro]
  T2 --> T4[4 Tela de cancelamento]
```
Confira que não há ciclo (A depende de B que depende de A). Se houver, uma das tarefas precisa ser dividida.

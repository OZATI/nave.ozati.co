# Documento vivo do incidente

Um documento só, num lugar que todos do incidente abrem (canal fixado, documento compartilhado, issue). Atualize sempre que algo acontece. Sem segredo e sem dado pessoal de cliente: use identificadores.

```markdown
# Incidente <AAAA-MM-DD> <nome curto>
Estado: em andamento | estabilizado | encerrado
Gravidade: <combinada pelo time>

## Papéis
Comando: <nome> | Operação: <nome> | Comunicação: <nome> | Registro: <nome ou agente>

## Sintoma
<o que o usuário vê; como foi percebido (alerta, cliente, pessoa do time)>

## Impacto conhecido
<quem é afetado, desde quando, o que não funciona; atualizar>

## Últimas mudanças antes do início
<deploys, configuração, fornecedor, com horário>

## Linha do tempo (hora local)
| Hora | Quem | O que aconteceu ou foi feito | Resultado |
|---|---|---|---|

## Mudanças feitas durante o incidente (para desfazer ou manter depois)
| Hora | Mudança | Quem aprovou | Desfazer depois? |
|---|---|---|---|

## Avisos enviados
| Hora | Para quem | Canal | Resumo |
|---|---|---|---|

## Perguntas abertas
- <o que ainda não sabemos>
```

## Como o agente mantém o documento
- Anota cada fato com hora e fonte (alerta, saída de comando, mensagem de quem).
- Separa fato de hipótese: hipótese vai na seção de perguntas.
- Lembra quem comanda do próximo aviso combinado.
- Não executa nada em produção sem o ok de quem comanda, e anota o ok.

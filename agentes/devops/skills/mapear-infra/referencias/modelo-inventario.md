# Modelo do inventário

Copie, preencha e guarde onde o time guarda documentação. Coluna `fonte` em toda tabela: arquivo, comando, painel ou "dito pela pessoa". Nenhuma senha, token ou chave no documento.

```markdown
# Inventário de infraestrutura: <projeto>
Levantado em <data> por <quem> | Revisar em <data combinada>

## Resumo
<3 a 5 linhas: quantos serviços, custo mensal conferido, os 3 maiores riscos>

## Contas
| Fornecedor | Para que serve | Dono da conta | Cobrança em nome de | Segundo fator | fonte |
|---|---|---|---|---|---|

## Serviços e servidores
| Serviço | Onde roda | Versão | Como reinicia | Responsável | Backup | Monitorado | fonte |
|---|---|---|---|---|---|---|---|

## Domínios e certificados
| Domínio | Registrador | DNS em | Aponta para | Domínio vence | Certificado vence | fonte |
|---|---|---|---|---|---|---|

## Custos (último mês fechado: <mês/ano>)
| Fornecedor | Valor | Moeda | fonte |
|---|---|---|---|
| **Total conferido** | | | |

## Acessos
| Conta ou servidor | Pessoa ou papel | Meio (convite, chave SSH, senha compartilhada) | Ainda precisa? | fonte |
|---|---|---|---|---|

## Riscos
| Risco | Por que importa | Sugestão | Prioridade (pessoa decide) |
|---|---|---|---|

## O que não conferi
- <item>: <motivo>
```

## Como preencher
- Data sempre no formato `AAAA-MM-DD`.
- Valor como aparece na fatura (`R$ 89,90`, `US$ 20.00`), sem converter moeda.
- "Monitorado" é sim só se existe alerta que chega a uma pessoa; painel que ninguém olha é não.
- "Ainda precisa?" é pergunta para a pessoa; o inventário não remove acesso.
- Riscos sem prioridade definida: a ordem é sugestão, a decisão é da pessoa.

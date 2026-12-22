# Exemplo: inventário de uma loja pequena

> **Caso fictício.** Empresa, domínios, fornecedores e valores inventados para mostrar a forma. Os domínios `.example` são reservados para exemplo (RFC 2606) e os valores são de mentira.

# Inventário de infraestrutura: loja-modelo
Levantado em 2026-03-02 pelo DevOps (IA) com a sócia responsável | Revisar em 2026-06-02

## Resumo
4 serviços em 3 contas. Custo conferido: R$ 000,00 por mês (falta a fatura do e-mail). Riscos maiores: certificado do subdomínio da API vence em 12 dias; servidor pago no cartão pessoal de um ex-sócio; banco sem backup testado.

## Contas
| Fornecedor | Para que serve | Dono da conta | Cobrança em nome de | Segundo fator | fonte |
|---|---|---|---|---|---|
| Hospedagem A | Site e loja | sócia | empresa | sim | painel |
| VPS B | API e banco | ex-sócio | pessoa física | não sabe | dito pela sócia |
| Registrador C | Domínio e DNS | sócia | empresa | sim | painel |

## Serviços e servidores
| Serviço | Onde roda | Versão | Como reinicia | Responsável | Backup | Monitorado | fonte |
|---|---|---|---|---|---|---|---|
| Loja | Hospedagem A | não conferido | painel | sócia | diário da hospedagem | não | painel |
| API | VPS B, Docker | imagem api:3.1 | `docker compose up -d` | sem dono | não | não | `compose.yaml`, `docker ps` |
| Banco | VPS B, Docker | postgres 16 | junto com a API | sem dono | não | não | `compose.yaml` |

## Domínios e certificados
| Domínio | Registrador | DNS em | Aponta para | Domínio vence | Certificado vence | fonte |
|---|---|---|---|---|---|---|
| loja-modelo.example | C | C | Hospedagem A | 2027-01-10 | 2026-05-20 | painel, openssl |
| api.loja-modelo.example | C | C | VPS B | (mesmo domínio) | 2026-03-14 | openssl |

## Riscos
| Risco | Por que importa | Sugestão | Prioridade (pessoa decide) |
|---|---|---|---|
| Certificado da API vence em 12 dias | Loja para de falar com a API | Renovação automática, via `infra-como-codigo` | alta (decidido pela sócia) |
| VPS no cartão pessoal do ex-sócio | Pode ser cancelada sem aviso | Transferir a conta para a empresa | alta (decidido pela sócia) |
| Banco sem backup testado | Perda de pedidos | Backup diário e teste de restauração | a decidir |

## O que não conferi
- Fatura do e-mail: a sócia não tinha acesso no dia.
- Versão da loja: painel não mostra.
```

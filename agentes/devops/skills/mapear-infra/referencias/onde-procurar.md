# Onde procurar

Fontes de cada informação do inventário, da mais barata para a mais cara. Todos os comandos abaixo só leem.

## No repositório
| Procure | O que revela |
|---|---|
| `Dockerfile`, `compose.yaml`, `docker-compose.yml` | Serviços, portas, imagens, volumes, versão de runtime |
| `*.tf`, `*.tofu`, `.terraform.lock.hcl` | Recursos de nuvem já descritos como código e o provedor |
| Playbooks e inventários do Ansible (`*.yml` com `hosts:`) | Servidores e o que é instalado neles |
| `.github/workflows/*.yml` | Para onde a esteira publica e quais segredos ela usa (só os nomes) |
| `.env.example` | Nomes das variáveis: banco, e-mail, pagamentos, armazenamento |
| `vercel.json`, `netlify.toml`, `fly.toml`, `.hostinger/` | Plataforma de hospedagem |
| README e pasta `docs/` | O que alguém já documentou (conferir se ainda vale) |

Use busca por nome (`git ls-files`, busca do editor) em vez de abrir arquivo por arquivo.

## Comandos de leitura
| Pergunta | Comando |
|---|---|
| Para onde o domínio aponta | `dig +short <domínio>` e `dig +short NS <domínio>` |
| Registro de e-mail | `dig +short MX <domínio>` |
| Quando vence o certificado | `echo \| openssl s_client -connect <domínio>:443 -servername <domínio> 2>/dev/null \| openssl x509 -noout -enddate` |
| Quando vence o domínio | `whois <domínio>` (alguns registros escondem a data; aí o painel do registrador) |
| O que roda no servidor | `docker ps`, `docker compose ls`, `systemctl list-units --type=service --state=running` |
| Uso de disco e memória | `df -h`, `free -h` |
| Recursos que o OpenTofu já gerencia | `tofu state list` (só leitura; o estado pode ter dado sensível, não copie valores) |
| Quem tem chave SSH no servidor | Contar as linhas de `~/.ssh/authorized_keys` de cada usuário e anotar o comentário de cada chave |

Rode comandos em servidor só com acesso combinado e anote no inventário que foram rodados.

## Nos painéis (com a pessoa)
- **Cobrança:** fatura do último mês fechado de cada fornecedor. Anote mês, valor e moeda.
- **Usuários e convites:** lista de membros de cada conta (hospedagem, nuvem, GitHub, registrador, DNS).
- **Backups:** existe, com que frequência, onde fica, quando foi o último teste de restauração.
- **Monitoramento e alertas:** existe, para quem o alerta vai.

## Perguntas para a pessoa, uma por vez
1. Quem contratou cada serviço e em nome de quem está a conta?
2. Quem saiu da empresa nos últimos tempos e tinha acesso?
3. Já caiu alguma vez? O que aconteceu?
4. Existe algo rodando "no computador de alguém" ou num serviço gratuito pessoal?

## Fontes
- [OpenTofu, documentação](https://opentofu.org/docs/) e [dados sensíveis no estado](https://opentofu.org/docs/language/state/sensitive-data/)
- [Docker Compose](https://docs.docker.com/compose/)

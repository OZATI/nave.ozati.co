---
name: mapear-infra
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Faz o inventário de onde um sistema roda, com servidores, serviços, domínios, certificados, custos e quem tem acesso a cada coisa, só lendo, sem mudar nada. Use na primeira tarefa em um projeto, quando ninguém sabe "onde isso está hospedado", antes de uma migração ou quando chegar uma conta que ninguém reconhece.
---

# Mapear infra

Mapear a infraestrutura é fazer a lista de tudo que mantém um sistema no ar: onde ele roda, quanto custa e quem tem a chave de cada porta. A palavra que guia esta skill é **inventário**: só leitura, cada linha com a fonte de onde veio.

## Quando usar
- Primeira tarefa do DevOps em um projeto, antes de qualquer mudança.
- Ninguém sabe dizer onde o site, o banco ou o e-mail estão hospedados.
- Antes de migrar, cortar custo ou trocar de fornecedor.
- Chegou uma cobrança que ninguém reconhece.

Para saber só a tecnologia do código que vai ao ar, a skill `detectar-stack` (Deploy) é mais rápida.

## Regras
- Ler sem mudar: só comandos e telas de consulta. Qualquer ajuste vira item na lista de riscos, para depois.
- Pedir à pessoa acesso de leitura ou que ela mesma abra o painel. Acesso de administrador fica para quando houver mudança aprovada.
- Registrar quem tem acesso e por qual meio. A senha em si fica no cofre da pessoa, fora do inventário.
- Copiar custos da fatura ou do painel de cobrança, com mês e moeda. Custo sem fonte fica "não conferido".
- Marcar cada linha com a fonte: arquivo do repositório, comando, tela de painel ou "dito pela pessoa".
- Ler só o que precisa: busca por nome de arquivo no repositório, não leitura inteira.

## Passo a passo
1. **Combinar o alcance.** Quais sistemas entram, quem responde por eles e qual acesso de leitura existe.
   **Pronto quando:** a lista de sistemas e a pessoa de contato de cada um estão escritas, e a pessoa confirmou.
2. **Ler o repositório.** Procurar o que o código diz sobre onde roda: Dockerfile, compose, `*.tf`, playbooks, `.github/workflows`, `.env.example`, arquivos de plataforma. Ver [onde-procurar.md](referencias/onde-procurar.md).
   **Pronto quando:** cada arquivo de infraestrutura encontrado tem uma linha no inventário, ou está anotado "nenhum arquivo de infra no repositório".
3. **Listar contas e painéis.** Com a pessoa: hospedagem, nuvem, registro de domínio, DNS, e-mail, CDN, banco gerenciado, monitoramento, serviços pagos de terceiros.
   **Pronto quando:** cada conta tem fornecedor, para que serve, quem é o dono da conta e se a cobrança está em nome da empresa.
4. **Mapear servidores e serviços.** O que roda em cada lugar, com versão quando der, e como reinicia.
   **Pronto quando:** a tabela de serviços do [modelo-inventario.md](referencias/modelo-inventario.md) está preenchida e cada linha tem fonte.
5. **Conferir domínios e certificados.** Para cada domínio: onde está registrado, onde está o DNS, para onde aponta e quando vencem domínio e certificado.
   **Pronto quando:** todo domínio da lista tem as datas de vencimento ou "não conferido" com o motivo.
6. **Somar custos.** Valor por conta, do último mês fechado, copiado da fatura ou do painel.
   **Pronto quando:** cada conta tem valor com fonte, ou "não conferido"; o total soma só os valores conferidos.
7. **Mapear acessos.** Quem entra em cada conta e servidor, por qual meio (senha, chave SSH, convite), e se tem segundo fator.
   **Pronto quando:** cada conta e servidor tem a lista de pessoas com acesso, sem nenhuma senha escrita.
8. **Apontar riscos e entregar.** Listar o que pode derrubar o sistema ou gerar custo surpresa: vencimentos próximos, conta pessoal pagando serviço da empresa, servidor sem dono, acesso de ex-colaborador, falta de backup ou de monitoramento.
   **Pronto quando:** o inventário e a lista de riscos estão entregues no formato abaixo e a pessoa recebeu.

## Entrega
O arquivo do [modelo-inventario.md](referencias/modelo-inventario.md), preenchido, guardado onde o time guarda documentação (pasta `docs/` do repositório, por PR, ou a wiki do cliente). Junto:
- Resumo de 3 a 5 linhas: quantos serviços, quanto por mês (só o conferido), os 3 maiores riscos.
- Lista "o que não conferi", com o motivo (sem acesso, painel fora do ar, pessoa não sabia).

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/onde-procurar.md](referencias/onde-procurar.md) | Passos 2 a 5, para saber onde olhar e quais comandos de leitura usar |
| [referencias/modelo-inventario.md](referencias/modelo-inventario.md) | Passo 4 em diante, para preencher o inventário |
| [exemplos/inventario-ficticio.md](exemplos/inventario-ficticio.md) | Para ver um inventário pronto |

## Fora do escopo
- Corrigir os riscos achados: cada um vira tarefa, com `infra-como-codigo` ou `observabilidade`.
- Auditoria de segurança completa ou teste de invasão.
- Negociar preço com fornecedor.
- Estrutura do repositório e proteção de branch: `../../../../skills/github-estrutura/SKILL.md`.

## Fontes
- [OpenTofu, comandos e estado](https://opentofu.org/docs/) e [dados sensíveis no estado](https://opentofu.org/docs/language/state/sensitive-data/)
- [Docker Compose](https://docs.docker.com/compose/)
- [Config no ambiente, The Twelve-Factor App](https://12factor.net/config)
- [Livro de SRE do Google, índice](https://sre.google/sre-book/table-of-contents/)
- Gene Kim e outros, *The DevOps Handbook*, 2016 ([Open Library](https://openlibrary.org/books/OL26943593M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: inventário só de leitura com fonte por linha, custos conferidos, acessos sem senha e lista de riscos |

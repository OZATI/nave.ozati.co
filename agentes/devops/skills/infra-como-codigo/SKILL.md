---
name: infra-como-codigo
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Escreve e revisa a infraestrutura como código (OpenTofu, Ansible, Docker Compose), para toda mudança de servidor, rede ou serviço passar por PR, mostrar antes o que vai mudar e poder ser refeita do zero. Use em toda mudança de infraestrutura, ao revisar um PR que mexe em infra, ou quando alguém quiser "só ajustar direto no painel".
---

# Infra como código

Infraestrutura como código é descrever servidores, redes e serviços em arquivos de texto, revisados como qualquer código, em vez de clicar em painéis. A palavra que guia esta skill é **plano**: toda mudança mostra antes, por escrito, o que vai criar, mudar ou apagar.

## Quando usar
- Qualquer mudança de infraestrutura: servidor, DNS, banco gerenciado, fila, permissão, contêiner.
- Revisar um PR que mexe em `*.tf`, playbooks ou `compose.yaml`.
- Trazer para código algo que hoje só existe no painel.

Antes da primeira mudança num projeto, rode `mapear-infra`. Para o repositório, a branch protegida e a esteira, use `../../../../skills/github-estrutura/SKILL.md`.

## Regras
- Mudar a infraestrutura só pelo código, em branch e PR. Ajuste de emergência feito à mão volta para o código no mesmo dia, num PR.
- Gerar o plano (`tofu plan`, `ansible-playbook --check --diff`, `docker compose config`) e colar a saída no PR antes de aplicar.
- Escrever no PR como desfazer: o commit a reverter e o que o plano de volta vai mostrar.
- Aplicar primeiro em teste ou local. Produção só depois do ok de uma pessoa no PR.
- Guardar segredo em cofre, variável de ambiente ou *secret* da esteira. O código leva só o nome.
- Tratar o estado do OpenTofu e o arquivo de plano como sensíveis: estado remoto com trava e criptografia, fora do repositório.
- Fazer a menor mudança que resolve. Refatoração grande é outro PR, com o Tech Lead.

## Passo a passo
1. **Entender a mudança.** O que muda, por quê, o que existe hoje (inventário do `mapear-infra`) e quem aprova.
   **Pronto quando:** pedido, estado atual e aprovador estão escritos em uma tarefa ou no rascunho do PR.
2. **Escolher a ferramenta.** Usar a que o projeto já usa; sem nenhuma, ver [escolher-ferramenta.md](referencias/escolher-ferramenta.md).
   **Pronto quando:** a ferramenta está escolhida com o motivo em uma linha.
3. **Escrever a menor mudança.** Numa branch, com nomes claros e versão de provedor e de imagem fixada.
   **Pronto quando:** formatação e validação passam (`tofu fmt -check` e `tofu validate`, `ansible-lint` se o projeto usa, `docker compose config`).
4. **Gerar o plano.** Rodar contra o ambiente de teste e, sem aplicar, contra produção.
   **Pronto quando:** a saída do plano está guardada e cada recurso marcado para apagar ou recriar foi explicado.
5. **Abrir o PR.** Usar o modelo de [revisao-de-pr.md](referencias/revisao-de-pr.md): o que muda, plano colado (sem segredo), como testar, como desfazer, custo novo se houver.
   **Pronto quando:** o PR está aberto com todas as seções e a esteira passou.
6. **Aplicar em teste.** Aplicar no ambiente de teste e conferir que o serviço responde.
   **Pronto quando:** a prova (saída, URL respondendo, painel) está no PR.
7. **Aplicar em produção.** Depois do ok de uma pessoa no PR e do merge, aplicar o plano aprovado; se o estado mudou desde então, gerar de novo e mostrar.
   **Pronto quando:** o apply terminou sem erro, o serviço responde e o plano seguinte mostra "sem mudanças".
8. **Registrar.** Atualizar o inventário e o painel de monitoramento se algo novo entrou.
   **Pronto quando:** inventário atualizado e serviço novo com alerta e responsável (`observabilidade`).

## Entrega
```
PR: <link> | Ferramenta: <OpenTofu, Ansible, Compose>
Muda: <recursos criados, mudados, apagados, com números do plano>
Testado em: <ambiente>, prova: <saída ou URL>
Produção: aplicado em <data> com ok de <pessoa> | aguardando ok
Desfazer: <revert do commit X e aplicar; o que o plano de volta mostra>
Custo novo: <valor da página de preço do fornecedor, com link> | nenhum
O que não conferi: <ex.: não testei a troca de DNS com cache alto>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/escolher-ferramenta.md](referencias/escolher-ferramenta.md) | Passo 2, quando o projeto ainda não tem ferramenta |
| [referencias/revisao-de-pr.md](referencias/revisao-de-pr.md) | Passos 5 e 7, para abrir ou revisar um PR de infra |
| [referencias/segredos-e-estado.md](referencias/segredos-e-estado.md) | Sempre que a mudança tocar senha, chave, token ou o estado do OpenTofu |
| [exemplos/pr-ficticio.md](exemplos/pr-ficticio.md) | Para ver um PR de infra completo |

## Fora do escopo
- Desenho de arquitetura nova ou migração grande: vai para o Tech Lead, em nível avançado.
- A esteira de CI/CD em si (astronauta CI/CD).
- Publicar versão de aplicação (Deploy, com `deploy-minimo`).
- Escolher fornecedor de nuvem ou negociar contrato.

## Fontes
- [OpenTofu, documentação](https://opentofu.org/docs/), [tofu plan](https://opentofu.org/docs/cli/commands/plan/), [tofu apply](https://opentofu.org/docs/cli/commands/apply/), [dados sensíveis no estado](https://opentofu.org/docs/language/state/sensitive-data/), [import](https://opentofu.org/docs/language/import/)
- [Terraform, dados sensíveis](https://developer.hashicorp.com/terraform/language/manage-sensitive-data)
- [Ansible, check mode e diff mode](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html)
- [Docker Compose](https://docs.docker.com/compose/)
- [GitHub Actions, secrets](https://docs.github.com/en/actions/concepts/security/secrets)
- Gene Kim e outros, *The DevOps Handbook*, 2016 ([Open Library](https://openlibrary.org/books/OL26943593M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: plano antes de aplicar, PR com volta escrita, teste antes de produção, segredo e estado protegidos |

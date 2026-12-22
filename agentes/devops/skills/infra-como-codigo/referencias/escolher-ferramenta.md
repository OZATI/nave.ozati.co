# Escolher a ferramenta

Primeiro a que o projeto já usa. Depois, a mais simples que descreve a mudança. As três abaixo são as do AGENTE.md do DevOps.

| Ferramenta | Licença | Serve para | Quando escolher | Conferência antes de aplicar |
|---|---|---|---|---|
| **OpenTofu** | MPL-2.0 | Criar e mudar recursos de nuvem e serviços com API: servidor, DNS, banco gerenciado, armazenamento, permissões | O recurso é criado por API de um provedor (nuvem, DNS, CDN) | `tofu fmt -check`, `tofu validate`, `tofu plan -out=<arquivo>` |
| **Ansible** | GPL-3.0 | Configurar o que roda dentro de um servidor que já existe: pacotes, usuários, arquivos, serviços | Servidor próprio (VPS) que precisa ficar igual sempre | `ansible-playbook <arquivo> --check --diff` |
| **Docker Compose** | Apache-2.0 | Descrever os contêineres de um sistema e como se ligam | Aplicação com poucos serviços num servidor só | `docker compose config` |
| Kubernetes | Apache-2.0 | Orquestrar muitos contêineres em muitas máquinas | Só quando o tamanho pede; decisão do Tech Lead | `kubectl diff -f <arquivo>` |

## Combinações comuns
- **VPS pequena:** OpenTofu cria a máquina e o DNS; Ansible instala Docker e configura; Compose sobe a aplicação.
- **Hospedagem gerenciada sem API para tudo:** o que tem API vai para OpenTofu; o resto vira passos anotados no PR, até haver API.
- **Recurso que já existe e foi criado no painel:** trazer para o OpenTofu com bloco `import`, conferir que o plano fica "sem mudanças" e só então começar a mudar.

## OpenTofu e Terraform
O OpenTofu é a versão aberta, mantida pela Linux Foundation, que nasceu do Terraform e lê a mesma linguagem. Num projeto que já usa Terraform, continue nele; trocar é decisão do Tech Lead.

## Sinais de que é a ferramenta errada
- Muitos `null_resource` ou scripts dentro do OpenTofu para configurar servidor: isso é trabalho do Ansible.
- Playbook do Ansible criando recurso de nuvem e guardando o id à mão: isso é trabalho do OpenTofu.
- Compose com dezenas de serviços em várias máquinas: conversar com o Tech Lead.

## Fontes
- [OpenTofu, documentação](https://opentofu.org/docs/) e [import](https://opentofu.org/docs/language/import/)
- [Ansible, check mode e diff mode](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html)
- [Docker Compose](https://docs.docker.com/compose/)
- [Kubernetes, documentação](https://kubernetes.io/docs/home/)

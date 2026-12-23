# Segredos e estado

Senha, token e chave nunca vão para o repositório, nem para o chat, nem para a documentação. Aqui está onde eles moram em cada ferramenta.

## Onde guardar
| Situação | Onde fica o valor | O que vai no código |
|---|---|---|
| Esteira do GitHub | *Secrets* do repositório ou do ambiente | `${{ secrets.NOME }}` |
| OpenTofu | Variável de ambiente `TF_VAR_<nome>` ou cofre lido por provedor | `variable "nome" { sensitive = true }` |
| Ansible | Ansible Vault ou cofre externo | Referência à variável criptografada |
| Docker Compose | Arquivo de variáveis no servidor, fora do repositório, ou *secrets* do Compose | `${NOME}` e um `.env.example` com o nome sem valor |
| Aplicação na hospedagem | Variáveis de ambiente do painel da plataforma | Leitura por variável de ambiente |

A regra dos Twelve-Factor resume bem: se o código pudesse virar público agora sem vazar nenhuma credencial, a configuração está separada do jeito certo.

## O estado do OpenTofu é sensível
- O estado guarda os ids e **todos os atributos** dos recursos. Para banco de dados, pode conter a senha inicial.
- Estado local fica em JSON aberto no disco. Use estado remoto, com trava (para duas pessoas não aplicarem juntas) e criptografia.
- O OpenTofu tem criptografia própria de estado e de plano; ative quando o backend não criptografa.
- Marcar variável como `sensitive` esconde o valor na tela, mas ele continua no estado.
- O arquivo salvo por `tofu plan -out` leva a configuração e os valores da mudança; pode ter segredo em texto aberto se a criptografia de plano não estiver ligada. Não anexe no PR; cole só a saída da tela.
- `.gitignore` do projeto com `*.tfstate`, `*.tfstate.*`, `.terraform/` e os arquivos de plano.

## Se um segredo vazou
1. Avisar a pessoa responsável agora.
2. **Trocar** a credencial no fornecedor (revogar a velha). Apagar o arquivo não basta: o valor continua no histórico e em cópias.
3. Atualizar o novo valor no cofre e nas variáveis.
4. Registrar como incidente (`incidente-e-postmortem`) se houve exposição pública.

Limpar o histórico do Git para remover o valor é decisão do Tech Lead e do dono do repositório, porque reescreve o histórico de todo mundo. A troca da credencial vem antes e resolve o risco.

## Fontes
- [OpenTofu, dados sensíveis no estado](https://opentofu.org/docs/language/state/sensitive-data/)
- [OpenTofu, tofu plan e o arquivo de plano](https://opentofu.org/docs/cli/commands/plan/)
- [Terraform, dados sensíveis](https://developer.hashicorp.com/terraform/language/manage-sensitive-data)
- [GitHub Actions, secrets](https://docs.github.com/en/actions/concepts/security/secrets)
- [Config no ambiente, The Twelve-Factor App](https://12factor.net/config)

# Travas do ciclo comentário vira PR

Lista para o passo 4. Cada item vira "feito" ou "não feito, porque ...". Páginas conferidas em 12/12/2026 (links no fim).

## 1. Quem pode chamar o agente
- [ ] Só quem tem permissão de escrita. Na Claude Code Action isso já é o padrão: ela confere a permissão em eventos de issue, PR, comentário e revisão.
- [ ] `allowed_non_write_users` vazio. A própria documentação chama essa opção de arriscada.
- [ ] `allowed_bots` vazio, salvo um bot conhecido e anotado. Bots liberados não passam pela conferência de permissão.
- [ ] PR de fork desligado (`allow_fork_prs` fica `false`, o padrão).

## 2. Entrada não confiável
- [ ] Combinado no CONTRIBUTING: antes de chamar o agente num texto vindo de fora, uma pessoa lê o texto cru (comentário HTML, caractere invisível e atributo escondido podem carregar ordens).
- [ ] Nenhum `run:` do workflow usa direto `${{ github.event.comment.body }}` ou título de issue; se precisar, passa por variável de ambiente.
- [ ] `pull_request_target` não é usado; se for, o job não faz checkout do código do PR.

## 3. Permissões
- [ ] Token do workflow com o mínimo: escrever em conteúdo, PR e issue; mais nada.
- [ ] O agente não alcança outros repositórios nem *secrets* de deploy.
- [ ] Chave do modelo de IA só nos *secrets*.

## 4. Rascunho e merge humano
- [ ] O PR do agente nasce em rascunho. PR em rascunho não pode receber merge até alguém marcar "pronto para revisão".
- [ ] A `main` exige PR, revisão aprovada e CI verde (ruleset ou proteção de branch, ver skill github-estrutura).
- [ ] Quem marca como pronto e faz o merge é uma pessoa, escrito no CONTRIBUTING.

## 5. O CI roda no PR do agente?
Eventos criados com o `GITHUB_TOKEN` padrão não disparam uma nova rodada de workflow (exceções: `workflow_dispatch` e `repository_dispatch`; e PR aberto ou atualizado assim pede aprovação antes de rodar). Se o agente empurra com esse token, o CI pode não rodar sozinho no PR dele.
- [ ] Na rodada de teste (passo 6), o CI rodou no PR do agente.
- [ ] Se não rodou: usar token de instalação de um GitHub App ou token pessoal guardado em *secret*, como a documentação indica, com ok da pessoa dona.

## Fontes
- Segurança da Claude Code Action: https://github.com/anthropics/claude-code-action/blob/main/docs/security.md
- Uso da Claude Code Action (opções de quem pode chamar): https://github.com/anthropics/claude-code-action/blob/main/docs/usage.md
- Uso seguro do GitHub Actions: https://docs.github.com/en/actions/reference/security/secure-use
- Disparar workflow e `GITHUB_TOKEN`: https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow
- Rascunho e pronto para revisão: https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/changing-the-stage-of-a-pull-request

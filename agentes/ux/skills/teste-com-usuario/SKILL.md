---
name: teste-com-usuario
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Prepara e conduz um teste de usabilidade curto com cerca de 5 pessoas do público, com roteiro de tarefas, pedido para pensar em voz alta e relatório do que travou. Use antes de lançar uma tela ou fluxo, quando o time discorda sobre um design, quando a revisão por heurísticas deixou dúvidas ou para conferir se uma correção funcionou.
---

# Teste com usuário

Esta skill organiza um teste simples: algumas pessoas do público tentam fazer tarefas reais no produto, falando o que pensam, enquanto alguém observa sem ajudar. A palavra que guia é **observar**: vale o que a pessoa faz, não o que ela diz que faria nem o que o time acha.

## Quando usar
- Antes de lançar uma tela, um fluxo ou uma mudança grande.
- O time não chega a acordo sobre qual versão é melhor.
- A skill `heuristicas` deixou "para testar com usuário".
- Depois de corrigir, para ver se a correção resolveu (nova rodada).

**Quando não é esta skill:** descobrir o que construir (entrevista de problema) é da descoberta do Product Manager; medir em escala (porcentagens, comparação estatística) pede estudo quantitativo, fora daqui; revisar sem gente, por regras, é `heuristicas` e `acessibilidade-wcag`.

## Regras
- Recrutar pessoas parecidas com o público real; colega do time não conta como participante.
- Começar com 5 pessoas por rodada. Com públicos bem diferentes (ex.: quem compra e quem vende), 3 a 4 de cada grupo, conforme a NN/g.
- Preferir várias rodadas pequenas a uma grande: testar, corrigir, testar de novo.
- Dar tarefas realistas, com objetivo e sem dizer onde clicar nem usar as palavras da tela.
- Pedir que a pessoa pense em voz alta e, depois, ficar quieto: quem conduz não ajuda, não explica e não defende o design.
- Pedir consentimento por escrito antes de gravar, guardar só o necessário e apagar no prazo combinado (LGPD).
- Dizer que é IA quando o agente falar com participante; a condução ao vivo é de uma pessoa da equipe quando possível.
- Relatar o que foi visto, com quantas pessoas, sem transformar 5 pessoas em porcentagem do público.

## Passo a passo
1. **Escrever as perguntas do teste.** O que o time precisa decidir com este teste (2 a 4 perguntas). Uma pergunta por linha, a mais importante primeiro.
   **Pronto quando:** as perguntas estão escritas e quem pediu concorda que a resposta delas muda alguma decisão.
2. **Definir quem participa.** Perfil do público (do onboarding), critério de inclusão e de exclusão, quantas pessoas por grupo. Incluir pessoas com deficiência quando o projeto permitir.
   **Pronto quando:** o perfil está escrito e o número de pessoas foi aprovado.
3. **Montar o roteiro.** Boas-vindas, consentimento, 3 a 5 tarefas, perguntas finais. Usar o modelo de [roteiro.md](referencias/roteiro.md).
   **Pronto quando:** o roteiro existe e cada pergunta do passo 1 é respondida por pelo menos uma tarefa.
4. **Ensaiar.** Rodar o roteiro com uma pessoa de fora do time (piloto). Corrigir tarefa confusa, tempo e o protótipo.
   **Pronto quando:** o piloto terminou e as correções estão feitas; o piloto não entra no resultado.
5. **Conduzir as sessões.** Uma pessoa por vez. Quem anota usa a tabela de [anotacoes-e-relatorio.md](referencias/anotacoes-e-relatorio.md): tarefa, concluiu ou não, onde travou, fala exata.
   **Pronto quando:** todas as sessões planejadas aconteceram (ou estão anotadas as que faltaram) e cada uma tem a tabela preenchida.
6. **Juntar o que se viu.** Agrupar os problemas iguais, contar em quantas sessões cada um apareceu e dar gravidade (escala da skill `heuristicas`).
   **Pronto quando:** a lista tem cada problema com "apareceu em X de N pessoas", gravidade e uma fala ou cena como prova.
7. **Relatar e propor a próxima rodada.** Responder às perguntas do passo 1, listar o que corrigir primeiro e o que testar de novo.
   **Pronto quando:** o relatório foi entregue e o time decidiu o que corrige antes da próxima rodada.

## Entrega
```markdown
## Teste com usuário: <produto/fluxo>, rodada <n>, <data>
Participantes: <N> (<perfil>) · Formato: <presencial/remoto, moderado> · Conduzido por: <quem>

### Respostas às perguntas do teste
1. <pergunta> → <o que se viu>

| # | Problema | Tarefa | Apareceu em | Gravidade | Prova (fala ou cena) | Sugestão |
|---|---|---|---|---|---|---|

**Funcionou bem:** <...>
**Próxima rodada:** <o que testar depois de corrigir>
**O que não conferi:** <ex.: só celular; nenhum participante com leitor de tela; protótipo sem dados reais>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/roteiro.md](referencias/roteiro.md) | No passo 3, para montar o roteiro e escrever as tarefas |
| [referencias/anotacoes-e-relatorio.md](referencias/anotacoes-e-relatorio.md) | Nos passos 5 e 6, para anotar e juntar os achados |
| [exemplos/rodada-de-agendamento.md](exemplos/rodada-de-agendamento.md) | Para ver uma rodada completa (caso fictício) |

## Fora do escopo
- Recrutar e pagar participantes: a skill define o perfil; quem recruta e paga é a empresa.
- Estudo quantitativo, teste A/B e pesquisa de opinião em escala.
- Entrevista de descoberta de problema (Product Manager).
- Testar com crianças, ou pedir dado sensível real do participante (saúde, por exemplo), sem regra própria do cliente e aprovação de uma pessoa responsável. Use dados inventados no protótipo.

## Fontes
Consultadas em 12/12/2026.
- [Why You Only Need to Test with 5 Users, Nielsen Norman Group](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/): 5 pessoas por rodada, várias rodadas pequenas, 3 a 4 por grupo quando há grupos diferentes.
- [Thinking Aloud: The #1 Usability Tool, Nielsen Norman Group](https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/): pessoas representativas, tarefas representativas, deixar a pessoa falar.
- [Usability Testing 101, Nielsen Norman Group](https://www.nngroup.com/articles/usability-testing-101/): os quatro elementos (quem conduz, tarefas, design e participante).
- [Involving Users in Evaluating Web Accessibility, W3C WAI](https://www.w3.org/WAI/test-evaluate/involving-users/): incluir pessoas com deficiência.
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm): consentimento (art. 7º, I, e art. 8º).
- Livro do AGENTE.md do UX: *Don't Make Me Think, Revisited* (Steve Krug).
- A ideia de escrever primeiro as perguntas que o teste precisa responder, uma por linha e a mais importante antes, vem da skill [to-questionnaire](https://github.com/mattpocock/skills/tree/main/skills/productivity/to-questionnaire) de Matt Pocock (MIT), adaptada com as nossas palavras.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: perguntas do teste, piloto, 5 pessoas por rodada, relatório com "apareceu em X de N" |

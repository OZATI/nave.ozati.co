# Formatos de retro

Escolha um. Repetir o mesmo formato por alguns ciclos está bom; troque quando as respostas ficarem iguais. Para mais ideias de atividades, o [Retromat](https://retromat.org/en/) reúne muitas, por fase da conversa.

## Qual escolher
| Situação | Formato | Tempo sugerido |
|---|---|---|
| Padrão, time pequeno | Manter, Mudar, Perguntar | Curto |
| Time novo ou primeira retro | Bom, Ruim, Ideia | Curto |
| Ciclo com muita coisa acontecendo ou incidente | Linha do tempo | Um pouco maior |
| Time em horários diferentes | Qualquer um, por escrito, com prazo | Prazo de um dia para responder |
| Time de uma pessoa com agentes | Ambiente do agente | Curto |

O tempo real o time combina. O Scrum Guide fixa só o máximo (três horas para um ciclo de um mês).

## Manter, Mudar, Perguntar
- **Manter:** o que funcionou e queremos continuar?
- **Mudar:** o que atrapalhou e queremos fazer diferente?
- **Perguntar:** o que ainda não entendemos e precisamos descobrir?

## Bom, Ruim, Ideia
- **Bom:** o que deu certo neste ciclo?
- **Ruim:** o que deu errado ou cansou?
- **Ideia:** o que poderíamos testar no próximo ciclo?

## Linha do tempo
1. Desenhe os dias do ciclo e marque os fatos da folha (entregas, bloqueios, incidentes).
2. Cada pessoa marca momentos bons e ruins.
3. Olhe onde há muitos momentos ruins juntos e pergunte o que aconteceu ali.

## Ambiente do agente
Para quem trabalha com agentes de IA, baseado na ideia da skill `retro` de Matt Pocock. Olhe uma ou duas sessões do ciclo e pergunte:
- **Onde o agente se perdeu?** Procurou muito tempo um arquivo ou uma informação? Falta um apontamento no `AGENTE.md`, numa skill ou num README.
- **O que uma checagem automática pegaria?** Erro que o linter, os testes ou a esteira já poderiam barrar. Ligue a checagem que existe antes de escrever uma regra nova.
- **Que instrução não muda nada?** Regra longa que o agente ignora ou repete à toa. Corte ou troque por checagem.
- **O que custou caro?** Leitura de arquivo inteiro, ferramenta lenta, modelo de nível alto onde o médio bastava (ver a skill `economia-de-tokens`).
- **Que informação faltou?** Acesso a log, a um painel ou a uma documentação que o agente precisou e não tinha.

## Perguntas de abertura (opcional)
- "Numa palavra, como foi este ciclo?"
- "De 1 a 5, quanto você conseguiu focar?" (sem pedir justificativa)

## Por escrito
- Mande a folha de fatos e as perguntas juntas.
- Dê um prazo claro e lembre uma vez quem não respondeu.
- Permita resposta sem nome se o time preferir; junte as respostas antes de mostrar.

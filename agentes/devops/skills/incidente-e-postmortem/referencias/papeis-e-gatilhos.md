# Papéis e gatilhos

## Quando declarar um incidente
O livro de SRE do Google sugere declarar se qualquer uma destas for verdade:
- É preciso chamar uma segunda equipe para resolver.
- A falha é visível para clientes.
- O problema continua sem solução depois de cerca de uma hora de análise focada.

Na dúvida, declare. Encerrar um incidente que era pequeno custa pouco.

## Quando escrever postmortem
Gatilhos comuns citados no capítulo de cultura de postmortem (o time define os limites antes):
- Queda ou piora visível ao usuário acima do limite combinado.
- Qualquer perda de dados.
- Intervenção de quem está de plantão, como rollback ou desvio de tráfego.
- Tempo de resolução acima do limite combinado.
- Falha de monitoramento: o problema foi achado por uma pessoa, não por alerta.

Qualquer pessoa envolvida pode pedir um postmortem.

## Papéis
| Papel | Faz | Em time pequeno |
|---|---|---|
| **Comando** | Tem a visão geral, decide, divide tarefas, chama quem falta | Pessoa responsável pelo sistema; nunca o agente sozinho |
| **Operação** | É a única que mexe em produção, sob o comando | DevOps ou Deploy, com ok do comando |
| **Comunicação** | Avisa afetados e interessados em intervalos combinados | Comando acumula, ou alguém do atendimento |
| **Registro e planejamento** | Mantém o documento vivo, anota mudanças a desfazer depois, abre tarefas | Bom papel para o agente |

## Passagem de comando
Quando quem comanda precisa sair (fim do turno, cansaço), a passagem é explícita: "você assume o comando?", e só termina quando a outra pessoa confirma. Anote a hora no documento.

## Sinais de que o incidente está desorganizado
- Duas pessoas mudando produção ao mesmo tempo sem combinar.
- Ninguém sabe dizer qual foi a última mudança feita.
- Interessados perguntando no canal técnico porque não receberam aviso.
- Todos olhando a causa e ninguém tentando restaurar.

Quando aparecer um, quem comanda para, redistribui os papéis e atualiza o documento.

## Fontes
- [Managing Incidents](https://sre.google/sre-book/managing-incidents/)
- [Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/)

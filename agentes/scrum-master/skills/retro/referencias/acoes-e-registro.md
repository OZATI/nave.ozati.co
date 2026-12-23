# Fatos, mudanças e registro

## Folha de fatos (passo 1)
Monte antes da conversa e envie junto do convite. Só fatos com fonte.

```markdown
## Fatos do ciclo <n> (<AAAA-MM-DD> a <AAAA-MM-DD>)
- Entregue: <cartões em "feito" no ciclo, com número>
- Não terminou: <cartões que ficaram em andamento e por quê, se o quadro diz>
- Parados: <cartões com idade acima do combinado, e quantos dias>
- Bloqueios: <bloqueios dos resumos diários; marque os que se repetiram>
- Revisão: <PRs que esperaram mais que o combinado>
- Incidentes: <se houve, com link>
- Mudanças da retro anterior: <cada uma: funcionou | não funcionou | não foi feita>
Fontes: quadro, docs/resumos/, PRs.
```

Número que você não conseguiu tirar de uma fonte fica fora ou marcado "a confirmar".

## Como escrever uma mudança (passo 5)
Formato: **Vamos <fazer o quê>, para <resolver qual problema>. Dono: <quem>. Saberemos que funcionou se <sinal>. Conferir em <data>.**

| Fraca | Forte |
|---|---|
| "Melhorar a comunicação" | "Vamos marcar o QA no canal quando um PR entrar em revisão, para os PRs não esperarem dias. Dono: Scrum Master. Funcionou se nenhum PR passar de 1 dia em revisão. Conferir na próxima retro." |
| "Testar mais" | "Vamos ligar os testes existentes na esteira de todo PR, para o erro aparecer antes da revisão. Dono: CI/CD. Funcionou se a esteira rodar em todos os PRs do ciclo. Conferir em 15 dias." |
| "Ter menos bloqueios" | "Vamos perguntar as dúvidas de negócio no planejamento, antes de a tarefa entrar em fazendo. Dono: Tech Lead com o Product Manager. Funcionou se nenhum bloqueio do ciclo for por falta de resposta de negócio." |

## Que tipo de mudança escolher
Prefira, nesta ordem, o que se sustenta sem depender de memória:
1. **Automática:** uma checagem na esteira, um alerta, um filtro no quadro.
2. **No material:** um modelo, uma linha no `AGENTE.md`, um passo numa skill, um campo no cartão.
3. **Combinado do time:** um acordo escrito no quadro ou em `docs/nave/config.md`.
4. **Lembrete:** só quando nada acima resolve.

## Modelo do registro (passo 6)
Arquivo `docs/retros/AAAA-MM-DD.md`:

```markdown
# Retro do ciclo <n>, <AAAA-MM-DD>

- **Formato:** <nome>
- **Participantes:** <papéis; nomes só se o time quiser>
- **Duração:** <tempo real>

## Da retro anterior
| Mudança | Resultado | Próximo passo |
|---|---|---|

## Fatos
<a folha de fatos, ou o link para ela>

## O que apareceu
| Grupo | Fatos ligados | Causa que controlamos |
|---|---|---|

## Manter
- <...>

## Mudanças
| # | Mudança | Dono | Funcionou se | Conferir em | Cartão |
|---|---|---|---|---|---|

## Não conferi
- <ex.: uma pessoa não respondeu; resumos de dois dias faltando>
```

## O que não entra no registro
- Frase que identifica quem errou.
- Desabafo pessoal ou assunto de saúde de alguém.
- Dado de cliente ou segredo.

---
name: retro
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Conduz a retrospectiva curta do fim de ciclo, a conversa em que o time olha como trabalhou, e termina com no máximo três mudanças, cada uma com dono e data para conferir. Use quando um ciclo ou sprint terminar, quando um problema se repetir no quadro ou nos resumos, ou depois de uma entrega ou incidente importante.
---

# Retro

A retrospectiva é uma conversa curta no fim de cada ciclo em que o time olha **como** trabalhou, não **o que** entregou, e escolhe o que manter e o que mudar. A palavra que guia esta skill é **experimento**: cada mudança escolhida é um teste pequeno, com dono e data para ver se funcionou.

## Quando usar
- Fim de ciclo ou sprint.
- Um problema apareceu de novo nos resumos diários (o mesmo bloqueio, a mesma revisão parada).
- Depois de uma entrega grande ou de um incidente.

Não é esta skill: revisar o produto entregue com quem pediu (é a revisão do ciclo, com o Product Manager), investigar a causa técnica de um incidente (é do Tech Lead ou do DevOps) ou mover cartões (use `quadro`).

## Regras
- Comece pelos fatos do ciclo, com fonte: quadro, resumos diários, PRs.
- Fale do processo, das ferramentas e dos combinados; deixe a avaliação de pessoas fora da sala.
- Dê a cada participante a chance de falar, inclusive por escrito e sem nome, se o time preferir.
- Saia com no máximo três mudanças. Uma mudança feita vale mais que dez anotadas.
- Cada mudança tem dono, um jeito de saber se funcionou e uma data para conferir.
- Prefira mudanças que se sustentam sozinhas: uma checagem automática, um modelo, uma regra no quadro, antes de "vamos lembrar de...".
- Comece cada retro conferindo as mudanças da retro anterior.
- Mantenha curta: o Scrum Guide fixa no máximo três horas para um ciclo de um mês e menos para ciclos menores; combine a duração com o time.
- A decisão do que mudar é do time. A skill prepara, conduz e registra.

## Passo a passo
1. **Juntar os fatos.** Leia o quadro do ciclo, os arquivos de `docs/resumos/` e o registro da retro anterior. Monte a folha de fatos de [acoes-e-registro.md](referencias/acoes-e-registro.md): entregue, parados, bloqueios repetidos, mudanças anteriores.
   **Pronto quando:** a folha de fatos existe, cada fato tem fonte e cada mudança da retro anterior está marcada como funcionou, não funcionou ou não foi feita.
2. **Combinar o formato.** Escolha um formato de [formatos.md](referencias/formatos.md) pelo tamanho do time e pelo tempo; combine se é ao vivo ou por escrito, quem participa e a duração.
   **Pronto quando:** data, duração, formato e participantes estão combinados, e a folha de fatos foi enviada antes.
3. **Coletar.** Faça as perguntas do formato e anote tudo, sem discutir ainda. Por escrito, dê um prazo e lembre quem não respondeu uma vez.
   **Pronto quando:** cada participante respondeu ou disse que não tem nada a acrescentar.
4. **Agrupar e entender.** Junte as respostas parecidas, ligue cada grupo a um fato da folha e pergunte "por quê?" até chegar a algo que o time controla.
   **Pronto quando:** cada grupo tem um nome, pelo menos um fato ligado e uma causa que o time pode mudar (ou a marca "fora do nosso controle").
5. **Escolher as mudanças.** O time escolhe até três grupos e escreve uma mudança para cada, no formato de [acoes-e-registro.md](referencias/acoes-e-registro.md).
   **Pronto quando:** há de uma a três mudanças, cada uma com dono, sinal de que funcionou e data para conferir, e o time concordou.
6. **Registrar e levar ao quadro.** Grave `docs/retros/AAAA-MM-DD.md` com o modelo, crie um cartão por mudança com a skill `quadro` e mande o resumo no canal.
   **Pronto quando:** o arquivo existe, cada mudança tem cartão e o resumo foi enviado (ou o rascunho entregue para aprovação).

## Entrega
- O arquivo `docs/retros/AAAA-MM-DD.md` no modelo de [acoes-e-registro.md](referencias/acoes-e-registro.md).
- Uma mensagem curta no canal:

```markdown
**Retro do ciclo <n ou datas>**
Manter: <1 ou 2 coisas que funcionaram>
Mudar: <mudança 1 (dono, conferir em DD/MM)>; <mudança 2 ...>
Da retro anterior: <funcionou / não funcionou / não foi feita>
Não conferi: <ex.: sem resposta de 1 pessoa; resumos de 2 dias faltando>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/formatos.md](referencias/formatos.md) | No passo 2, para escolher o formato e as perguntas |
| [referencias/acoes-e-registro.md](referencias/acoes-e-registro.md) | Nos passos 1, 5 e 6: folha de fatos, como escrever a mudança e modelo do registro |
| [exemplos/retro-de-um-ciclo.md](exemplos/retro-de-um-ciclo.md) | Para ver uma retro pronta (caso fictício) |

## Fora do escopo
- Avaliação de desempenho ou conversa individual sobre uma pessoa.
- Investigação técnica de incidente (causa raiz no código ou na infraestrutura).
- Mudar prioridade do produto ou prometer prazo.
- Conflito sério entre pessoas: avise quem lidera o time.

## Fontes
- [Scrum Guide 2020](https://scrumguides.org/scrum-guide.html) (CC BY-SA 4.0), seção Sprint Retrospective: olhar pessoas, interações, processos, ferramentas e a Definição de Pronto, e escolher as mudanças mais úteis. Versão em português: [PDF oficial](https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf).
- [Princípios do Manifesto Ágil, em português](https://agilemanifesto.org/iso/ptbr/principles.html): o último princípio, de o time refletir em intervalos regulares e ajustar o seu jeito de trabalhar.
- [Retromat](https://retromat.org/en/): banco de atividades para variar o formato.
- Matt Pocock, skill [retro](https://github.com/mattpocock/skills/tree/main/skills/engineering/retro) (MIT): melhorar o ambiente de trabalho do agente (checagem automática antes de regra escrita, instruções curtas, acesso à informação que faltou). Resumido com as nossas palavras.
- Jeff Sutherland, *Scrum: The Art of Doing Twice the Work in Half the Time*, 2015 ([Open Library](https://openlibrary.org/books/OL28563470M)).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 6 passos com critério de pronto, fatos antes da conversa, até três mudanças com dono e data, formatos, modelo de registro e exemplo fictício |

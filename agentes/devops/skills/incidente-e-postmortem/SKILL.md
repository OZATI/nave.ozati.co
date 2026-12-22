---
name: incidente-e-postmortem
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Organiza a resposta quando um sistema cai ou falha para os clientes (quem comanda, quem mexe, quem avisa, o que já foi feito) e depois escreve o postmortem sem culpados, com ações que têm dono e prazo definidos por uma pessoa. Use quando algo cai, quando clientes percebem uma falha, quando houve perda de dados ou quando um rollback de emergência foi necessário.
---

# Incidente e postmortem

Um incidente é quando o sistema falha de um jeito que as pessoas sentem: site fora do ar, pagamento que não passa, dado que some. A palavra que guia esta skill é **restaurar primeiro**: primeiro o serviço volta, depois se entende por quê, e por fim se aprende sem procurar culpado.

## Quando usar
- Algo caiu ou piorou e clientes podem perceber.
- O problema precisa de mais de uma equipe, ou continua sem solução depois de cerca de uma hora de análise focada (gatilhos do livro de SRE do Google).
- Houve perda de dados, rollback de emergência ou o monitoramento não pegou a falha.
- Depois de tudo isso: escrever o postmortem.

Para voltar uma versão publicada, o Deploy usa a skill `rollback`; aqui fica a coordenação.

## Regras
- Declarar cedo. Declarar e encerrar logo custa menos que descobrir tarde.
- Uma pessoa comanda o incidente. Só quem está no papel de operação mexe em produção, e cada mudança é anotada.
- Restaurar o serviço vem antes de achar a causa: voltar versão, desligar a função nova, redirecionar.
- Manter um documento vivo com a linha do tempo, atualizado durante o incidente.
- Avisar os afetados em intervalos combinados, mesmo sem novidade.
- Escrever o postmortem sem culpados: o foco é no sistema e no processo; todos agiram com a informação que tinham.
- Ações do postmortem têm dono e prazo definidos por uma pessoa. O agente propõe; a pessoa decide.
- Ação em produção espera o ok de quem comanda o incidente. O agente não comanda sozinho.

## Passo a passo
1. **Declarar.** Ver os gatilhos em [papeis-e-gatilhos.md](referencias/papeis-e-gatilhos.md), avisar o responsável e abrir o canal do incidente.
   **Pronto quando:** existe um canal, uma pessoa no comando e a primeira linha do documento com hora e sintoma.
2. **Dividir os papéis.** Comando, operação, comunicação e registro. Em time pequeno, uma pessoa acumula; o agente costuma ficar com o registro.
   **Pronto quando:** cada papel tem um nome no documento.
3. **Abrir o documento vivo.** Usar o modelo de [documento-do-incidente.md](referencias/documento-do-incidente.md).
   **Pronto quando:** o documento tem sintoma, impacto conhecido, papéis e a linha do tempo começada.
4. **Estabilizar.** Reunir o que mudou por último (deploy, configuração, fornecedor) e escolher a ação que restaura mais rápido com menos risco. Com o ok de quem comanda, executar (ex.: Deploy roda `rollback`).
   **Pronto quando:** o sintoma sumiu na medida que o usuário sente (alerta, `curl`, painel) e a prova está no documento.
5. **Comunicar.** Avisos aos afetados no início, a cada intervalo combinado e no fim.
   **Pronto quando:** o aviso de encerramento foi enviado e está registrado.
6. **Encerrar.** Quem comanda declara o fim depois de um tempo de observação combinado.
   **Pronto quando:** o documento tem hora de fim, ações provisórias que ficaram ativas e quem decide sobre elas.
7. **Escrever o postmortem.** Com o modelo de [modelo-postmortem.md](referencias/modelo-postmortem.md): resumo, impacto, linha do tempo, causas que contribuíram, o que ajudou, o que atrapalhou, ações.
   **Pronto quando:** todas as seções estão preenchidas com fatos do documento vivo e dos logs, e nenhuma frase aponta pessoa como causa.
8. **Revisar e combinar as ações.** Uma pessoa revisa e define dono e prazo de cada ação; o postmortem é compartilhado com quem foi afetado internamente.
   **Pronto quando:** cada ação tem dono e prazo definidos por uma pessoa, está numa fila de tarefas, e o postmortem foi publicado onde o time guarda documentação.

## Entrega
- Durante: o documento vivo, atualizado.
- Depois: o postmortem no formato do modelo e a lista de ações com link para cada tarefa.
- Sempre: "o que não conferi" (ex.: impacto exato em pedidos ainda não contado).

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/papeis-e-gatilhos.md](referencias/papeis-e-gatilhos.md) | Passos 1 e 2, para decidir se declara e dividir papéis |
| [referencias/documento-do-incidente.md](referencias/documento-do-incidente.md) | Passo 3, durante todo o incidente |
| [referencias/modelo-postmortem.md](referencias/modelo-postmortem.md) | Passos 7 e 8 |
| [exemplos/postmortem-ficticio.md](exemplos/postmortem-ficticio.md) | Para ver um postmortem pronto |

## Fora do escopo
- Escolher a ação técnica sem o ok de quem comanda.
- Comunicação pública oficial, imprensa ou aviso legal (ex.: vazamento de dados pessoais pela LGPD): é da direção da empresa, com o jurídico.
- Avaliação de desempenho de pessoas.
- Criar monitoramento novo durante o incidente: vira ação, feita depois com `observabilidade`.

## Fontes
- [Managing Incidents, livro de SRE do Google](https://sre.google/sre-book/managing-incidents/)
- [Postmortem Culture: Learning from Failure, livro de SRE do Google](https://sre.google/sre-book/postmortem-culture/)
- [Postmortem Practices for Incident Management, workbook de SRE do Google](https://sre.google/workbook/postmortem-culture/)
- [Emergency Response, livro de SRE do Google](https://sre.google/sre-book/emergency-response/)
- Gene Kim, Kevin Behr e George Spafford, *The Phoenix Project*, 2018 ([Open Library](https://openlibrary.org/books/OL27725888M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: declarar cedo, papéis, documento vivo, restaurar primeiro e postmortem sem culpados com ações decididas por uma pessoa |

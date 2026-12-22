---
name: heuristicas
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Revisa uma tela pelas 10 heurísticas de usabilidade de Nielsen e entrega a lista de problemas com gravidade, onde acontece e sugestão. Use quando surgir uma tela nova, quando alguém disser "as pessoas se perdem aqui", antes de mandar um layout para o Frontend ou para comparar duas versões de uma tela.
---

# Heurísticas

Esta skill olha uma tela como uma pessoa que vai usá-la e anota, com base em 10 regras conhecidas de usabilidade, tudo o que pode confundir, atrasar ou fazer errar. A palavra que guia é **tarefa**: todo problema é descrito pelo que atrapalha a pessoa a terminar o que veio fazer.

## Quando usar
- Toda tela nova, ainda em rascunho ou já no ar.
- Fluxo com reclamação ("não acho o botão", "não sei se salvou").
- Comparar a versão atual com uma proposta, antes de pedir código ao Frontend.

**Quando não é esta skill:** contraste, teclado e leitor de tela ficam na `acessibilidade-wcag`; tamanho e ordem dos textos na `hierarquia-de-texto`; ver pessoas reais usando, na `teste-com-usuario`. A heurística aponta suspeitas; o teste com gente confirma.

## Regras
- Fazer a tarefa principal na tela real (navegador integrado ou protótipo) antes de anotar qualquer coisa.
- Anotar um problema por linha, ligado a uma heurística só (a que melhor explica).
- Dar a gravidade na escala de 0 a 4 de Nielsen, olhando frequência, impacto e persistência.
- Descrever o problema pelo efeito na pessoa ("não sabe se o pedido foi enviado"), não pelo gosto ("botão feio").
- Guardar a prova: captura de tela ou o passo exato que mostra o problema.
- Dar uma sugestão concreta por problema, no idioma da tela e no guia da plataforma (Material no Android, Human Interface Guidelines no iOS).
- Registrar também o que funciona bem: ajuda o Frontend a não desfazer o que está certo.

## Passo a passo
1. **Fechar o escopo.** Anotar: qual tela ou fluxo, quem usa (do onboarding), a tarefa principal e o aparelho (celular, computador ou os dois).
   **Pronto quando:** tela, público, tarefa e aparelho estão escritos em 4 linhas.
2. **Fazer a tarefa como a pessoa faria.** Abrir a tela e cumprir a tarefa do começo ao fim, sem atalho de quem conhece o sistema. Anotar cada hesitação.
   **Pronto quando:** a tarefa foi feita até o fim (ou travou num ponto anotado) e há capturas dos momentos de dúvida.
3. **Primeira passada: o fluxo.** Percorrer de novo olhando o caminho todo com as 10 heurísticas em mente. Usar as perguntas de [perguntas-por-heuristica.md](referencias/perguntas-por-heuristica.md).
   **Pronto quando:** cada heurística tem ao menos uma anotação ou a marca "nada encontrado".
4. **Segunda passada: cada elemento.** Olhar botão por botão, campo por campo, mensagem por mensagem. Juntar o que repete numa linha só, com todos os lugares onde aparece.
   **Pronto quando:** a lista não tem problema duplicado e cada linha diz onde acontece.
5. **Dar gravidade.** Aplicar a escala de [gravidade.md](referencias/gravidade.md). Se outra pessoa (humana ou agente) também avaliou, cada um dá a nota sem ver a do outro e depois tiram a média.
   **Pronto quando:** toda linha tem nota de 0 a 4 e o motivo em poucas palavras.
6. **Sugerir e ordenar.** Escrever uma sugestão por problema, com antes e depois quando der. Ordenar da gravidade 4 para a 1. Problema que pede mudança grande vai marcado "conversar com Tech Lead".
   **Pronto quando:** a lista está ordenada e cada linha tem sugestão.
7. **Entregar e combinar o próximo passo.** Mandar no formato da Entrega. Propor o que virar teste com usuário (as dúvidas que só gente real resolve).
   **Pronto quando:** a pessoa recebeu a lista e respondeu quais itens seguem para o Frontend.

## Entrega
```markdown
## Heurísticas: <tela ou fluxo>, <data>
Tarefa avaliada: <tarefa> · Aparelho: <celular/computador> · Avaliado por: <quem>

| # | Gravidade | Heurística | Onde | Problema (efeito na pessoa) | Sugestão | Prova |
|---|---|---|---|---|---|---|

**Funciona bem:** <2 a 4 itens>
**Para testar com usuário:** <dúvidas que a heurística não resolve>
**O que não conferi:** <ex.: só celular; não testei com leitor de tela; sem dado de uso real>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/perguntas-por-heuristica.md](referencias/perguntas-por-heuristica.md) | No passo 3, para revisar cada heurística com perguntas práticas |
| [referencias/gravidade.md](referencias/gravidade.md) | No passo 5, para dar a nota de 0 a 4 |
| [exemplos/tela-de-cadastro.md](exemplos/tela-de-cadastro.md) | Para ver uma entrega completa (caso fictício) |

## Fora do escopo
- Auditoria de acessibilidade completa (use `acessibilidade-wcag`).
- Pesquisa com usuários, entrevista ou teste moderado (use `teste-com-usuario`).
- Redesenho do produto inteiro: a skill avalia uma tela ou fluxo por vez.
- Escrever o código da correção (é do Frontend).

## Fontes
Consultadas em 12/12/2026.
- [10 Usability Heuristics for User Interface Design, Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/): os nomes das 10 heurísticas (publicadas em 1994, revisadas pela NN/g em 2024).
- [Severity Ratings for Usability Problems, Nielsen Norman Group](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/): escala de 0 a 4 e os fatores frequência, impacto e persistência.
- [How to Conduct a Heuristic Evaluation, Nielsen Norman Group](https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/): avaliar de forma independente e depois juntar.
- [Laws of UX](https://lawsofux.com): leis de apoio (Fitts, Hick, Jakob) citadas nas perguntas.
- Livros do AGENTE.md do UX: *The Design of Everyday Things* (Don Norman) e *Don't Make Me Think, Revisited* (Steve Krug).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: duas passadas, gravidade de 0 a 4, entrega em tabela |

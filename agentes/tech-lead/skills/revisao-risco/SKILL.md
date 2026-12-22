---
name: revisao-risco
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Revisa só os trechos de um PR onde um erro custa caro (login, pagamento, dados pessoais, banco, segredos e desempenho) e devolve achados com arquivo, linha e prova. Use quando um PR mexer em login, permissão, pagamento, dados de pessoas, migração de banco ou dependências, ou quando o plano técnico marcar uma tarefa com "revisão de risco".
---

# Revisão de risco

Olhar com lupa só a parte de uma mudança de código que pode vazar dado, cobrar errado, apagar informação ou derrubar o sistema. O resto da revisão fica com o QA. A palavra que guia esta skill é **estrago**: para cada trecho, pergunte "se isso der errado, quem perde o quê?".

## Quando usar
- PR que mexe em login, senha, permissão ou sessão.
- PR que mexe em pagamento, preço ou cobrança.
- PR que lê, grava, apaga ou mostra dados pessoais.
- Migração de banco, troca de dependência, mudança na esteira ou na infraestrutura.
- Tarefa marcada com "revisão de risco" no plano técnico.

Não é esta skill: revisão de estilo e padrão de código do PR inteiro (é do QA ou de uma skill de revisão geral, como a `code-review` de Matt Pocock), nem teste de invasão no sistema em produção.

## Regras
- Revise a mudança contra um ponto fixo (a branch de destino ou um commit), nunca "de cabeça".
- Leia só os arquivos com sinal de risco e o que eles chamam; o resto vai para o QA com a lista.
- Cada achado traz arquivo, linha, o que pode dar errado e a prova (o trecho ou a saída de um comando).
- Mostre a saída real de teste ou ferramenta. Se não rodou, escreva "não rodei".
- Separe o que **bloqueia** do que é **ajuste** e do que é **sugestão**.
- Aprove quando a mudança deixa o sistema mais seguro ou igual e não abre risco novo, mesmo sem estar perfeita.
- Segredo encontrado no código: avise na hora, sem repetir o valor no comentário, e peça para trocar a chave.
- O merge é de uma pessoa. A skill comenta e recomenda; não faz merge.

## Passo a passo
1. **Fixar o que revisar.** Ache a branch do PR e o ponto de comparação. Confira que a diferença não está vazia. Leia a tarefa ou especificação ligada ao PR.
   **Pronto quando:** o ponto de comparação está anotado, a diferença tem arquivos e você sabe o que a tarefa pedia (ou anotou "sem tarefa ligada").
2. **Mapear os trechos de risco.** Rode `git diff <base>...HEAD | python3 scripts/mapear-risco.py` e complete à mão com a busca do projeto (Serena ou busca de texto), olhando quem chama as funções alteradas.
   **Pronto quando:** há uma lista de arquivos por área de risco e outra de arquivos sem sinal, que vai para o QA.
3. **Revisar cada área.** Para cada área da lista, siga as perguntas de [checklist-por-area.md](referencias/checklist-por-area.md). Leia o trecho alterado e o caminho até ele (quem chama, de onde vem o dado).
   **Pronto quando:** cada área da lista tem achados com arquivo e linha, ou a anotação "conferido, sem achado".
4. **Rodar o que dá para rodar.** Testes do projeto, o linter, a checagem de dependências da plataforma e a busca por segredos, se existirem no projeto. Não instale nada novo sem ok.
   **Pronto quando:** cada comando tem a saída real colada ou a nota "não rodei" com o motivo.
5. **Classificar e escrever.** Classifique cada achado e escreva o comentário seguindo [classificar-e-comentar.md](referencias/classificar-e-comentar.md).
   **Pronto quando:** todo achado tem classe (bloqueia, ajuste ou sugestão), o estrago possível e uma correção proposta.
6. **Entregar.** Publique a revisão no PR (ou entregue o texto para a pessoa publicar) e diga a recomendação: aprovar, aprovar com ajustes ou pedir mudança.
   **Pronto quando:** a revisão está no PR ou com a pessoa, e a lista de arquivos sem sinal foi passada ao QA.

## Entrega
```markdown
## Revisão de risco: <PR ou branch>, contra <base>
**Recomendação:** aprovar | aprovar com ajustes | pedir mudança

| Classe | Área | Arquivo:linha | O que pode dar errado | Correção proposta |
|---|---|---|---|---|

**Comandos rodados:** <comando e resumo da saída real, ou "não rodei">
**Para o QA (sem sinal de risco):** <lista de arquivos>
**O que não conferi:** <ex.: não testei com dados reais; não li o serviço de e-mail chamado na linha 40>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/checklist-por-area.md](referencias/checklist-por-area.md) | No passo 3, com as perguntas de cada área de risco |
| [referencias/classificar-e-comentar.md](referencias/classificar-e-comentar.md) | No passo 5, para decidir a classe e escrever o comentário |
| [scripts/mapear-risco.py](scripts/mapear-risco.py) | No passo 2, para achar os arquivos e linhas com sinal de risco |
| [exemplos/revisao-de-pr.md](exemplos/revisao-de-pr.md) | Para ver uma revisão pronta (caso fictício) |

## Fora do escopo
- Revisar estilo, nomes e organização do PR inteiro (QA).
- Teste de invasão, auditoria formal ou parecer de conformidade com lei.
- Corrigir o código no lugar do autor; a skill propõe, o autor muda.
- Aprovar ida para produção: quem decide é uma pessoa.

## Fontes
- [OWASP Top 10:2025](https://top10.owasp.org/2025): as dez categorias de risco mais comuns em aplicações web.
- [OWASP Secure Code Review Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html): revisão por diferença, começar pelas áreas de maior risco.
- [Google Engineering Practices, The Standard of Code Review](https://google.github.io/eng-practices/review/reviewer/standard.html): aprovar quando a mudança melhora a saúde do código, mesmo sem estar perfeita.
- Matt Pocock, skill [code-review](https://github.com/mattpocock/skills/tree/main/skills/engineering/code-review) (MIT): revisar contra um ponto fixo e separar "segue a especificação" de "segue os padrões". Resumido com as nossas palavras.
- Martin Kleppmann, *Designing Data-Intensive Applications*, 2017 ([Open Library](https://openlibrary.org/books/OL26780701M)): dados, concorrência e confiabilidade.
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: 6 passos com critério de pronto, checklist por área, classes de achado, script que mapeia o risco no diff e exemplo fictício |

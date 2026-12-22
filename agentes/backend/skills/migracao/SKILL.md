---
name: migracao
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Muda a estrutura do banco de dados (criar ou alterar tabela, coluna ou índice, ou mover dados) por meio de um arquivo de migração que sempre tem o caminho de volta testado. Use quando a tarefa pede uma tabela ou coluna nova, mudar ou apagar uma coluna, criar índice, ou corrigir dados em lote.
---

# Migração de banco · skill do Backend

O banco guarda os dados da empresa; uma migração é um arquivo que muda a forma do banco de um jeito que dá para repetir em todo lugar (no computador, no teste e em produção). A palavra que guia esta skill é **volta**: nenhuma migração sai sem o caminho de volta escrito e testado, e sem um plano para os dados que já existem.

## Quando usar
- Tabela, coluna, índice ou restrição nova.
- Renomear, mudar tipo ou apagar coluna ou tabela.
- Mover ou corrigir dados em lote (preencher coluna nova, juntar dois campos).

Não é esta skill: a rota que usa a coluna nova (skill `api`) nem consulta lenta sem mudança de estrutura (Tech Lead).

## Regras
- Toda migração tem ida e volta: `upgrade`/`downgrade`, `up`/`down`, ou o arquivo de volta que a ferramenta pede. Volta testada, não só escrita.
- Usar a ferramenta de migração que o projeto já usa. SQL solto no banco de produção, nunca.
- Uma migração, um assunto. Mudança de estrutura e correção de dados em arquivos separados.
- Mudança que apaga ou reescreve dado segue em etapas (expandir, migrar, contrair), uma versão do app por vez.
- Migração que ficou em produção não se edita: o conserto é uma migração nova.
- Testar com volume parecido com o real quando a tabela é grande, para saber se trava.
- Rodar em produção é decisão de uma pessoa, com backup conferido e janela combinada.
- Dado pessoal: coluna nova só se a funcionalidade precisa (LGPD, art. 6º, III).

## Passo a passo
1. **Ler o estado atual.** Ver a ferramenta de migração do projeto, a última migração aplicada e o modelo da tabela. Conferir o banco (PostgreSQL, MySQL, SQLite) em [bancos.md](referencias/bancos.md).
   **Pronto quando:** você sabe a ferramenta, o comando de ida e de volta, o banco de cada ambiente e quantas linhas a tabela tem em produção (ou "não sei", anotado).
2. **Classificar a mudança.** Usar a tabela de [etapas-seguras.md](referencias/etapas-seguras.md): só adiciona, muda algo que o app em produção ainda lê, ou apaga.
   **Pronto quando:** a mudança tem uma classe e, se for "muda" ou "apaga", o plano de etapas está escrito na tarefa.
3. **Escrever a ida.** Gerar o arquivo com a ferramenta do projeto ([python.md](referencias/python.md) ou [node.md](referencias/node.md)) e ler o que foi gerado linha por linha.
   **Pronto quando:** o arquivo faz só o que a tarefa pede; nada de mudança gerada sem querer em outra tabela.
4. **Escrever a volta.** A volta desfaz a ida e diz o que acontece com os dados que entraram depois. Se a volta perde dado (coluna apagada), isso fica escrito no topo do arquivo e no PR.
   **Pronto quando:** a volta existe, e a perda de dado dela, se houver, está escrita com as palavras "perde dado".
5. **Testar ida, volta e ida.** Num banco local ou de teste com dados de exemplo: aplicar, voltar, aplicar de novo. Rodar a suíte de testes depois da última ida.
   **Pronto quando:** os três comandos terminaram sem erro, a estrutura final é igual depois da segunda ida, e os testes passam. A saída real está guardada.
6. **Medir o risco em produção.** Para tabela grande, estimar se a mudança trava escrita (ver [bancos.md](referencias/bancos.md)). Escrever o plano de execução: quando, quem roda, backup, como saber que deu certo, quando voltar.
   **Pronto quando:** o plano tem as cinco linhas preenchidas e o Tech Lead viu se a mudança mexe em modelo de dados, pagamento ou segurança.
7. **Abrir o PR.** Seguir a skill compartilhada [github-estrutura](../../../../skills/github-estrutura/SKILL.md), com a saída do passo 5 e o plano do passo 6.
   **Pronto quando:** o PR está aberto e marcado para revisão; rodar em produção fica com o Deploy, depois do ok de uma pessoa.

## Entrega
```markdown
**Migração:** <nome do arquivo>  ·  **Classe:** adiciona | muda | apaga  ·  **Etapa:** <n de m>
**Ida:** <o que faz, em uma linha>
**Volta:** <o que faz>  ·  **Perde dado na volta?** não | sim: <qual>
**Teste ida, volta, ida:** <comandos e saída real>
**Plano em produção:** quando / quem roda / backup / sinal de sucesso / quando voltar
**O que não conferi:** <ex.: tempo com o volume de produção, banco de produção é outra versão>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/etapas-seguras.md](referencias/etapas-seguras.md) | No passo 2, para classificar e dividir em etapas |
| [referencias/bancos.md](referencias/bancos.md) | Nos passos 1 e 6, para o que muda entre PostgreSQL, MySQL e SQLite |
| [referencias/python.md](referencias/python.md) | Projeto com Alembic ou Django |
| [referencias/node.md](referencias/node.md) | Projeto com Prisma ou Knex |
| [exemplos/renomear-coluna.md](exemplos/renomear-coluna.md) | Para ver uma mudança em etapas, com ida, volta e entrega |

## Fora do escopo
- Trocar de banco (de MySQL para PostgreSQL, por exemplo): projeto do Tech Lead.
- Ajuste fino de desempenho do servidor de banco.
- Rodar em produção: Deploy, depois do ok de uma pessoa.
- Restaurar backup depois de um desastre: plano de continuidade, não migração.

## Fontes
Conferidas em 12/12/2026.
- [Alembic, tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html): `upgrade()`, `downgrade()`, `alembic downgrade -1`.
- [Django, Migrations](https://docs.djangoproject.com/en/stable/topics/migrations/): voltar migração, operações irreversíveis, `RunPython` com `reverse_code`, PostgreSQL e MySQL.
- [Prisma, gerar migração de volta](https://www.prisma.io/docs/orm/prisma-migrate/workflows/generating-down-migrations).
- [Knex, migrações](https://knexjs.org/guide/migrations.html): `up`, `down`, `migrate:rollback`.
- [PostgreSQL, ALTER TABLE e colunas](https://www.postgresql.org/docs/current/ddl-alter.html) e [CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) (`CONCURRENTLY`).
- [MySQL 8.4, comandos com commit implícito](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html).
- [SQLite, ALTER TABLE](https://www.sqlite.org/lang_altertable.html).
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 6º, III.
- Livro do Backend: *Designing Data-Intensive Applications* (Kleppmann), sobre mudar esquema com o sistema no ar.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: ida e volta testadas, mudança em etapas, plano para produção, referências por banco e por ferramenta, exemplo fictício |

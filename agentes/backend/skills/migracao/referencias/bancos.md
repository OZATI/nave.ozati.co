# O que muda entre os bancos

A mesma migração se comporta diferente em cada banco. Confira o banco de **produção**, não só o do computador: projeto que usa SQLite local e PostgreSQL em produção precisa testar no PostgreSQL.

| Assunto | PostgreSQL | MySQL | SQLite |
|---|---|---|---|
| Mudança de estrutura dentro de transação | Sim: se a migração falha no meio, tudo volta (o Django roda cada migração numa transação neste banco) | Não: comandos como `ALTER TABLE` e `CREATE TABLE` fazem commit implícito. Falhou no meio, o que já rodou fica; desfazer à mão antes de tentar de novo | Suporta transação, mas o `ALTER TABLE` é limitado (linha abaixo) |
| `ALTER TABLE` | Completo | Completo | Só um subconjunto. `DROP COLUMN` não funciona se a coluna é usada por índice, chave ou restrição; para outras mudanças, a documentação descreve recriar a tabela |
| Coluna nova com valor padrão | Valor padrão constante não reescreve a tabela; valor que muda a cada linha (ex.: `clock_timestamp()`) reescreve todas as linhas | Conferir na documentação da versão em uso | Conferir na documentação |
| Índice em tabela grande | `CREATE INDEX CONCURRENTLY` evita travar escrita, mas não roda dentro de transação: a migração precisa estar marcada como sem transação | Conferir a opção da versão em uso | Tabela costuma ser pequena; criar normal |

## Antes de rodar em tabela grande
- Contar as linhas em produção (ou pedir a quem tem acesso).
- Testar a migração numa cópia com volume parecido e medir o tempo.
- Se trava escrita por tempo que o negócio não aguenta, dividir em etapas ([etapas-seguras.md](etapas-seguras.md)) ou combinar uma janela com a pessoa.

## Fontes
- [PostgreSQL, Modifying Tables](https://www.postgresql.org/docs/current/ddl-alter.html) (coluna com valor padrão).
- [PostgreSQL, CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html) (`CONCURRENTLY` fora de bloco de transação).
- [MySQL 8.4, Statements That Cause an Implicit Commit](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html).
- [SQLite, ALTER TABLE](https://www.sqlite.org/lang_altertable.html).
- [Django, Migrations](https://docs.djangoproject.com/en/stable/topics/migrations/) (transação no PostgreSQL, falta dela no MySQL).

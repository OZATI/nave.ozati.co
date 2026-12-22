# Migração em Python

Use a ferramenta que o projeto já tem. Comandos exatos e opções: veja `--help` da ferramenta e a documentação da versão instalada.

## Alembic (SQLAlchemy)
- Arquivo de migração tem duas funções: `upgrade()` (ida) e `downgrade()` (volta). A documentação diz que a volta é opcional; aqui ela é obrigatória.
- Ida até a última: `alembic upgrade head`. Voltar uma: `alembic downgrade -1`.
- Teste ida, volta, ida: `alembic upgrade head && alembic downgrade -1 && alembic upgrade head`.
- Gerou com `--autogenerate`? Leia o arquivo inteiro: a própria documentação pede revisão manual das migrações candidatas, que podem trazer mudança que você não pediu ou deixar de ver outra.
- Fontes: [Alembic, tutorial](https://alembic.sqlalchemy.org/en/latest/tutorial.html) e [Auto Generating Migrations](https://alembic.sqlalchemy.org/en/latest/autogenerate.html).

## Django
- `python manage.py makemigrations <app>` gera; `python manage.py migrate` aplica.
- Voltar: `python manage.py migrate <app> <migracao_anterior>` (ex.: `migrate reservas 0007`). Voltar tudo do app: `migrate <app> zero`.
- Operações automáticas (`AddField`, `RenameField` e outras) sabem voltar sozinhas.
- `RunPython(ida, volta)`: passe sempre a função de volta. Sem ela, voltar dá erro.
- `RunSQL`: passe o SQL de volta (`reverse_sql`); sem ele a migração é irreversível e voltar levanta `IrreversibleError`.
- Teste ida, volta, ida: `migrate <app>`, `migrate <app> <anterior>`, `migrate <app>`.
- Fontes: [Django, Migrations](https://docs.djangoproject.com/en/stable/topics/migrations/) e [Migration Operations](https://docs.djangoproject.com/en/stable/ref/migration-operations/) (`RunSQL` com `reverse_sql`, `RunPython` com `reverse_code`).

## Banco de teste
- Rode contra um banco local do mesmo tipo do de produção (contêiner, se o projeto já usa).
- Dados de exemplo inventados; nunca copie dado pessoal de produção para a máquina.

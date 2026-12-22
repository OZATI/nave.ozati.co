# Migração em Node

Use a ferramenta que o projeto já tem. Comandos exatos e opções: veja a documentação da versão instalada.

## Prisma
- O `prisma migrate dev` gera e aplica a ida, mas não escreve volta sozinho. A volta é um arquivo `down.sql` que você gera e guarda junto da migração.
- Gerar a volta (antes de criar a ida): `npx prisma migrate diff` comparando o esquema novo com as migrações existentes, com saída em SQL (`--script > down.sql`). Os parâmetros exatos estão no guia abaixo e mudam entre versões.
- Usar a volta quando a ida **falhou**: `npx prisma db execute --file ./down.sql` e depois `npx prisma migrate resolve --rolled-back <nome>`.
- Ida que deu certo e precisa ser desfeita: o guia manda voltar o `schema.prisma` e criar uma migração nova.
- Teste ida, volta, ida: aplicar, rodar o `down.sql` num banco de teste, aplicar de novo.
- Fonte: [Prisma, Generating down migrations](https://www.prisma.io/docs/orm/prisma-migrate/workflows/generating-down-migrations).

## Knex
- Cada arquivo exporta `up` (ida) e `down` (volta).
- Criar: `npx knex migrate:make <nome>`. Ida até a última: `npx knex migrate:latest`. Voltar o último lote: `npx knex migrate:rollback`. Voltar uma: `npx knex migrate:down`.
- Teste ida, volta, ida: `migrate:latest`, `migrate:rollback`, `migrate:latest`.
- Fonte: [Knex, Migrations](https://knexjs.org/guide/migrations.html).

## Outras ferramentas (TypeORM, Sequelize, Drizzle e parecidas)
Procure na documentação oficial da ferramenta como ela escreve e roda a volta. Se ela não tem volta, escreva o SQL de volta à mão, guarde ao lado da migração e teste do mesmo jeito.

## Banco de teste
- Mesmo tipo de banco da produção; dados de exemplo inventados.

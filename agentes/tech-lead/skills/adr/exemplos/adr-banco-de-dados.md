# Exemplo: ADR de banco de dados

> **Caso fictício.** A empresa, o sistema e os fatos abaixo foram inventados para mostrar a forma. Não há números reais nem cliente real.

## Passo 1, os três sinais
- Difícil de desfazer: sim, trocar de banco depois exige migrar os dados.
- Estranho sem contexto: sim, alguém pode perguntar por que não usamos o banco "da moda".
- Escolha de verdade: sim, havia PostgreSQL, MongoDB e manter a planilha.

## Passo 2, script
```
$ python3 scripts/proximo-adr.py docs/adr --titulo "Guardar a agenda no PostgreSQL que já roda o site"
pasta	docs/adr	existe
adrs	2
proximo	0003
arquivo	docs/adr/0003-guardar-a-agenda-no-postgresql-que-ja-roda-o-site.md
```
Nenhum ADR parecido: é uma decisão nova.

## Resultado

# 0003. Guardar a agenda no PostgreSQL que já roda o site

- **Status:** aceito
- **Data:** 2026-01-20
- **Quem decidiu:** gerente da clínica e Tech Lead

## Contexto
A Clínica Exemplo quer agenda online. O site já usa Django com PostgreSQL, mantido por uma pessoa da empresa de TI parceira. Hoje a agenda é uma planilha. Dois pacientes não podem marcar o mesmo horário.

## Decisão
Usamos tabelas novas no PostgreSQL que já existe para guardar horários e consultas.

## Por quê
É o banco que a equipe já mantém, tem cópia de segurança configurada e garante que só uma marcação vença quando duas chegam juntas (transação com trava na linha do horário).

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| PostgreSQL atual (escolhida) | Já mantido; transações; sem custo novo de servidor | Tabelas novas no mesmo banco do site |
| MongoDB novo | Esquema flexível | Mais um banco para manter e copiar; ninguém da equipe conhece |
| Continuar na planilha | Nada a construir | Não impede marcação dobrada; não funciona pelo site |

## Consequências
- Fica mais fácil: relatórios junto com o cadastro de pacientes.
- Fica mais difícil: uma falha no banco derruba site e agenda juntos.
- Precisa mudar: a rotina de cópia de segurança passa a incluir as tabelas novas.

## O que não conferi
- Não medi o desempenho com muitos acessos ao mesmo tempo.
- Não li o contrato da empresa de TI parceira sobre o banco.

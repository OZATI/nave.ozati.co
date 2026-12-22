# Cortar em fatias

Cortar certo é a parte mais difícil. A fatia boa é fina, passa por todas as camadas e deixa a pessoa fazer **alguma coisa** de verdade no fim.

## Fatia vertical e fatia horizontal
| Horizontal (evitar) | Vertical (fazer) |
|---|---|
| "Criar todas as tabelas" | "Cadastrar um aluno só com nome, e ver o nome na lista" |
| "Fazer todas as telas" | "Editar o nome de um aluno" |
| "Fazer toda a API" | "Buscar aluno pelo nome" |

Na horizontal, nada funciona até a última parte ficar pronta, e o erro de encaixe aparece no fim. Na vertical, cada fatia prova que as camadas conversam.

## A primeira fatia (o *tracer bullet*)
- A mais fina que atravessa tudo: um campo, uma rota, uma tabela, uma linha na tela.
- Serve para descobrir cedo o que está errado na montagem (banco que não conecta, rota que a tela não acha, permissão).
- Fica no sistema: é o esqueleto que as próximas fatias engordam, não um protótipo para jogar fora.

## Jeitos de cortar
| Corte | Primeira fatia | Fatias seguintes |
|---|---|---|
| Por operação | Criar e listar | Editar, apagar, buscar |
| Por campo | Só os campos obrigatórios | Campos opcionais, foto, anexo |
| Por regra | Caso comum | Exceções e limites (ex.: turma lotada) |
| Por papel | Uma pessoa usando | Permissões de outros papéis |
| Por caminho | Caminho feliz | Mensagens de erro, desfazer, confirmar |
| Por canal | Tela do computador | Celular, e-mail de aviso |

## Critério de aceite de cada fatia
Uma frase que dá para testar na tela:
- "Dado que estou logada como secretaria, quando cadastro o aluno 'Ana' e salvo, então vejo 'Ana' na lista de alunos."
- Sem "funcionar bem" nem "ser rápido": o que exatamente a pessoa vê.

## Sinais de fatia grande demais
- Mais de um dia de trabalho.
- Mexe em mais de uma tabela nova **e** em mais de uma tela.
- O critério de aceite precisa de "e" mais de duas vezes.
- Não dá para mostrar nada à pessoa até o fim.

Qualquer sinal: cortar de novo e mostrar a nova lista à pessoa.

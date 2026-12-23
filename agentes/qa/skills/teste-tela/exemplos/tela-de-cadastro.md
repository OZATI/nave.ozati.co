# Exemplo: teste da tela de cadastro de paciente

> **Exemplo fictício.** A clínica, a tela, os casos e os resultados foram inventados para mostrar a forma. Não vieram de um projeto real.

## Passo 1, preparo
- Tela: "Novo paciente", em `https://teste.clinica.example/pacientes/novo`.
- Usuário de teste: papel "recepção".
- Critérios de aceite: (a) cadastrar com nome, data de nascimento e telefone; (b) paciente aparece na busca pelo nome; (c) telefone é opcional.

## Passo 2, roteiro
| # | Caso | Esperado (escrito antes) |
|---|---|---|
| 1 | Caminho feliz: nome, nascimento e telefone, salvar | Mensagem "Paciente cadastrado" e aparece na busca |
| 2 | Caminho feliz: sem telefone | Salva normalmente |
| 3 | Erro: nome só com espaços | Erro "Informe o nome" ao lado do campo |
| 4 | Erro: nascimento no futuro | Erro ao lado do campo; nada é salvo |
| 5 | Erro: clicar duas vezes rápido em "Salvar" | Um só cadastro |
| 6 | Permissão: abrir a tela deslogado | Vai para o login |

## Entrega
**Tela:** Novo paciente · ambiente de teste · PR (link fictício)
**Decisão:** REPROVADO
**Testado em:** Chromium do navegador integrado · computador 1280 px · celular emulado 390 px

| # | Caso | Esperado | Obtido | Resultado | Relato |
|---|---|---|---|---|---|
| 1 | Caminho feliz completo | Cadastra e aparece na busca | Igual | ok | |
| 2 | Sem telefone | Salva | Igual | ok | |
| 3 | Nome só com espaços | Erro no campo | Salvou paciente sem nome | falhou | relato 1 |
| 4 | Nascimento no futuro | Erro no campo | Erro no campo | ok | |
| 5 | Clique duplo em Salvar | Um cadastro | Dois cadastros iguais | falhou | relato 2 |
| 6 | Deslogado | Vai ao login | Igual | ok | |

**Teclado:** ok · **Celular:** botão "Salvar" fica escondido atrás do teclado do celular, relato 3 · **Acessibilidade básica:** campo de data sem rótulo associado, relato 4
**O que não testei:** Safari; leitor de tela; sessão vencida (ambiente não permite encurtar).

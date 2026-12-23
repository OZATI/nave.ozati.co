# Casos de erro

Escolha pelo risco: o que mais prejudica o cliente ou a empresa se der errado nesta tela. Três é o mínimo; tela com dinheiro, dado pessoal ou permissão pede mais.

## Por tipo de campo
| Campo | Casos |
|---|---|
| Texto obrigatório | Vazio · só espaços · muito longo · acentos e emoji · texto colado com quebra de linha |
| E-mail | Sem arroba · com espaço · domínio sem ponto · maiúsculas |
| Número e dinheiro | Zero · negativo · decimal com vírgula e com ponto · muito grande · letras |
| Data | Data passada · futura demais · 29 de fevereiro · formato trocado (dia e mês) |
| CPF, CEP, telefone | Com e sem máscara · dígitos a menos · todos iguais |
| Arquivo | Tipo errado · grande demais · nome com acento · nenhum arquivo |
| Seleção | Nenhuma opção · opção que some depois de escolhida |

## Por comportamento da tela
| Situação | O que provocar |
|---|---|
| Envio duplo | Clicar duas vezes rápido em "Salvar" ou "Pagar" |
| Voltar e recarregar | Botão voltar do navegador depois de salvar; recarregar no meio do formulário |
| Sem conexão ou lenta | Ferramentas do navegador em modo lento ou offline; enviar |
| Erro do servidor | Pedir a quem fez como forçar um erro no ambiente de teste; a tela mostra mensagem útil? |
| Lista vazia | Usuário sem nenhum registro |
| Lista grande | Muitos registros: pagina? trava? |
| Sessão vencida | Deixar a tela aberta até o login expirar (se o ambiente permitir encurtar) e salvar |
| Duas abas | Mudar o mesmo registro em duas abas |

## Por permissão
| Situação | O que tentar |
|---|---|
| Sem login | Abrir o endereço da tela direto, deslogado |
| Papel errado | Entrar com usuário de outro papel |
| Registro de outra pessoa | Trocar o número do registro no endereço (ex.: `/pedidos/123` para `/pedidos/124`) |

Os casos de permissão são os de maior risco: um achado aqui vai como gravidade alta no `relato-bug`.

## Como escrever o esperado
Antes de testar, escreva o que deveria acontecer, a partir do critério de aceite ou do padrão do projeto. Sem critério para um caso, anote "esperado a combinar" e pergunte a quem fez o PR; não decida sozinho que é erro.

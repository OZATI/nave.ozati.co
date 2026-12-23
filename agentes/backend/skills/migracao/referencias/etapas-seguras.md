# Etapas seguras

Enquanto a migração roda, a versão antiga do app continua no ar lendo e gravando. A pergunta de cada etapa é: **a versão do app que está em produção agora continua funcionando com o banco novo?**

## Classes de mudança
| Classe | Exemplos | Como fazer |
|---|---|---|
| Só adiciona | Tabela nova; coluna nova que aceita vazio ou tem valor padrão; índice novo | Uma migração. A volta apaga o que foi criado |
| Muda algo que o app lê | Renomear coluna; mudar tipo; juntar ou separar campos; tornar obrigatório | Em etapas (abaixo). Nunca numa migração só |
| Apaga | Tirar coluna ou tabela | Só depois que nenhuma versão no ar lê aquilo. A volta recria a estrutura, mas **perde dado**: diga isso no PR |

## Expandir, migrar, contrair
Para "muda" e "apaga". Cada etapa é um PR e um deploy próprio.

1. **Expandir.** Criar a estrutura nova ao lado da velha (ex.: coluna `nome_completo` nova, sem apagar `nome`). Volta: apagar a nova.
2. **Gravar nos dois.** O app passa a gravar na velha e na nova. Volta: o app anterior.
3. **Copiar o passado.** Migração de dados preenche a nova a partir da velha, em lotes se a tabela é grande. Volta: limpar a nova (a velha está intacta).
4. **Ler da nova.** O app passa a ler só da nova. Volta: o app anterior, que ainda lê da velha.
5. **Contrair.** Quando nenhuma versão no ar usa a velha, apagar a velha. Volta: recriar a coluna e copiar de volta da nova; anotar o que se perde.

Projeto pequeno, sem usuário nas horas da mudança e com a pessoa de acordo, pode juntar etapas. Isso fica escrito no PR, com o motivo.

## Migração de dados
- Arquivo separado da mudança de estrutura.
- Idempotente: rodar duas vezes não estraga (ex.: só atualiza linhas onde a coluna nova ainda está vazia).
- Em lotes quando a tabela é grande, para não segurar trava por muito tempo.
- No Django, `RunPython` recebe a função de ida e a de volta; sem a de volta, voltar dá erro.
- Antes de rodar em produção: contar quantas linhas serão mudadas e comparar com o esperado.

## Sinais de que a volta não basta
- A ida apaga dado: a volta recria a estrutura vazia. Plano B é o backup, e o backup precisa ter sido testado.
- A ida chama serviço externo ou manda e-mail: isso não volta. Tire da migração.
- A ida depende de dado que o app muda durante a janela: combine uma pausa de escrita ou use as etapas acima.

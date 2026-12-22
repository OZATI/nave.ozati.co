# Modelo do plano de deploy

Preencha antes de qualquer comando e mostre à pessoa. O plano fica no PR, na tarefa ou na conversa, onde o time já guarda as coisas. Sem segredo: escreva o nome da variável, nunca o valor.

```markdown
## Plano de deploy: <projeto> <versão nova>

**Liberação**
- Versão: <tag ou commit>
- QA aprovou: <onde está o ok>
- Pessoa que liberou: <nome do papel>, <data e hora>

**Hoje no ar**
- Versão atual: <tag, commit ou id do deploy>
- Como descobri: <comando ou tela>

**Ida (nesta ordem)**
1. <comando>
2. <comando>

**Conferência**
- Endereço: <URL> responde 200
- Versão nova visível em: <rodapé, /versao, cabeçalho, texto novo>
- Caminho principal: <ex.: abrir produto e chegar ao carrinho>

**Volta (se a conferência falhar)**
1. <comando exato de volta para a versão atual>
2. Conferir de novo os três itens acima.
- Dados: <"sem mudança de banco" ou o que foi feito antes, como backup e onde está>

**Quem acompanha:** <pessoa avisada e disponível durante o deploy>
```

## Conferência do plano antes de pedir o ok
- A versão de volta existe de verdade (tag, deploy anterior ou cópia guardada).
- O comando de volta foi copiado da documentação da plataforma, não escrito de memória.
- Se há migração de banco, existe backup recente e o Tech Lead viu o plano.
- Nenhum valor de segredo aparece no texto.
- A pessoa que acompanha sabe que o deploy vai começar.

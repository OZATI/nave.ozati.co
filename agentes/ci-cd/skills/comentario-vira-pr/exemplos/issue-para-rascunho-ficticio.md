# Exemplo: da issue ao PR em rascunho

> **Exemplo fictício.** O repositório "agenda-exemplo", as pessoas, os números de issue e PR e os resultados abaixo são inventados para mostrar a forma. Não são uma rodada real.

## Passo 1, chão conferido
- `main` exige PR, 1 aprovação e o check `CI / testes` verde.
- Última rodada de CI na `main`: verde.

## Passo 2, agente
Claude Code Action (MIT). O time já tem conta na API da Anthropic, paga pela empresa. Pessoa dona da instalação: a Tech Lead (fictícia) "Ana".

## Passo 6, rodada de teste
1. Issue #12 (fictícia): "O README diz 'instalaçao' sem til. Corrigir." Critério de pronto: palavra corrigida, nada mais muda.
2. Ana, que tem escrita, comenta na issue: `@claude corrija o erro de digitação descrito acima`.
3. O agente faz commit na branch `claude/issue-12` e responde com o link para criar o PR.
4. Ana abre o link e cria o PR como **rascunho**, com `Closes #12` no texto.
5. O CI roda no PR #13 (fictício): verde.
6. Ana revisa o diff (1 linha), marca como pronto para revisão; o revisor "Bruno" aprova e faz o merge.

## Entrega
```
Agente: Claude Code Action · licença MIT · conta da empresa
Como chamar: @claude no comentário, por quem tem escrita
Travas: escrita obrigatória [x] · bots desligados [x] · PR em rascunho [x] · main protegida [x] · secret no cofre [x]
Rodada de teste: issue #12 → PR em rascunho #13 → CI passou → revisão de Bruno
O que não conferi: comportamento com PR de fork (desligado); custo por mês
```

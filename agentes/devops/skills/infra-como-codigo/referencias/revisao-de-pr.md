# PR de infraestrutura: modelo e revisão

## Modelo do corpo do PR
```markdown
## O que muda
<uma ou duas frases para quem não é técnico: "cria um backup diário do banco">

## Por quê
<tarefa ou incidente que pediu>

## Plano
<saída do tofu plan, ansible --check --diff ou docker compose config, sem segredo>
Resumo: <N> a criar, <N> a mudar, <N> a apagar

## Como testei
<ambiente de teste, comando, prova>

## Como desfazer
<reverter este PR e aplicar; o que o plano de volta deve mostrar; dados que não voltam>

## Custo
<valor da página de preço do fornecedor, com link e data> | nenhum custo novo

## Aprovação
Produção só depois do ok de <papel> neste PR.
```

## Lista de revisão
Quem revisa (agente ou pessoa) confere cada item e responde no PR.

**Plano**
- [ ] O plano está colado e bate com o código do PR.
- [ ] Todo recurso marcado para **apagar** ou **recriar** (`-/+`) foi explicado. Recriar banco, disco ou bucket perde dados.
- [ ] Nada fora do pedido aparece no plano (sinal de mudança feita à mão no painel).

**Segurança**
- [ ] Nenhum segredo no código, no plano colado ou nos logs da esteira.
- [ ] Portas abertas para a internet só as necessárias, com motivo.
- [ ] Permissões no mínimo necessário (quem e o que pode acessar).
- [ ] Estado remoto com trava e criptografia; nenhum arquivo `*.tfstate` ou plano salvo no PR.

**Operação**
- [ ] Versões de provedor, módulo e imagem fixadas.
- [ ] Recurso novo tem dono, alerta e entra no inventário.
- [ ] A volta está escrita e é possível (o que não volta, como dado apagado, está dito).

**Tamanho**
- [ ] Um assunto por PR. Mudança grande foi quebrada em partes que podem ir ao ar sozinhas.

## Como responder na revisão
- Aprovar só com o plano conferido. "Parece certo" sem plano não é revisão.
- Pedido de mudança aponta a linha e diz o que fazer, no positivo: "fixe a versão do provedor em `~> 5.0`".
- O agente revisa e comenta; o ok para produção é de uma pessoa.

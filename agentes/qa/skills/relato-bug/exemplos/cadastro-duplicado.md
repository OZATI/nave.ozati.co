# Exemplo: cadastro de paciente duplicado

> **Exemplo fictício.** A clínica, a tela e os números foram inventados para mostrar a forma. Continua o exemplo fictício da skill `teste-tela`.

## Rascunho (como chegou)
"Cadastrei e ficou dois, acho que o salvar está bugado."

## Passos 1 e 2, reproduzir e enxugar
- Tentativas: clique duplo rápido em "Salvar" deu duplicado em 4 de 5 tentativas; clique único, nenhum duplicado em 5.
- Enxugado: o telefone e a data não importam; basta o nome e o clique duplo.
- Onde não acontece: com a rede em modo lento, o botão parece travar depois do primeiro clique e não duplica (palpite, não confirmado).

## Passo 4, duplicado
Busca nas issues por "duplicado", "clique duplo" e "Salvar": nada parecido.

## Passo 6, a issue

**Título:** Clique duplo em Salvar cria paciente duplicado

**O que aconteceu**
```markdown
**Obtido:** dois pacientes iguais aparecem na busca depois de um clique duplo em "Salvar".
**Esperado:** um só cadastro (critério de aceite a da tarefa: "cadastrar paciente").
**Frequência:** às vezes (4 de 5 tentativas com clique duplo; 0 de 5 com clique único)
**Gravidade:** média (dá para apagar o duplicado, mas a recepção não vai perceber sempre)
**Prova:** caso-05-clique-duplo.png (nome do paciente de teste, sem dado real)
**Onde não acontece:** clique único

### Palpites (não confirmados)
- O botão não fica desativado enquanto o pedido de salvar está em andamento.
- A API aceita dois cadastros iguais em seguida.

### Teste que pegaria isto
- Teste de API: enviar o mesmo cadastro duas vezes seguidas e esperar um só registro, ou a segunda resposta indicando duplicado.

Achado em: teste-tela do PR da tela "Novo paciente"
```

**Como reproduzir**
```markdown
Ponto de partida: logado como recepção no ambiente de teste, na tela "Novo paciente".
1. Digitar "Paciente Teste 1" no nome.
2. Dar clique duplo rápido em "Salvar".
3. Ir em "Pacientes" e buscar "Paciente Teste 1" → aparecem dois.
```

**Onde (navegador, aparelho, versão):** Chromium do navegador integrado, computador, ambiente de teste, commit `abc1234` (fictício).

## Entrega para quem pediu
`#(número) · média · Clique duplo em Salvar cria paciente duplicado`

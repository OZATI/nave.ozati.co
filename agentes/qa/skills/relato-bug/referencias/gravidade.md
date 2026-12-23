# Gravidade

Gravidade mede o efeito no cliente. Prioridade (o que consertar primeiro) é decisão do Product Manager com o time; a gravidade é a informação que o QA entrega para essa decisão.

| Gravidade | Quando | Exemplos | O que fazer |
|---|---|---|---|
| **Crítica** | Perde dado, mostra dado de outra pessoa, cobra errado, ou ninguém consegue usar a função principal | Pedido some depois de pago; cliente vê pedido de outro cliente | Avisar uma pessoa na hora; segurança vai por canal privado, não em issue pública |
| **Alta** | Uma função importante não funciona e não há jeito de contornar | Não dá para cadastrar paciente no celular | Avisar quem cuida da área no mesmo dia; bloqueia o PR |
| **Média** | Funciona com contorno, ou erro em função secundária | Clique duplo cria cadastro duplicado, mas dá para apagar | Issue normal; o PR pode seguir se o time concordar |
| **Baixa** | Visual, texto ou incômodo pequeno | Botão desalinhado; erro de digitação na mensagem | Issue normal ou lista de pequenos ajustes |

## Ajustes
- Acontece com muita gente ou na tela mais usada: subir um nível.
- Só acontece num caso raro e com contorno simples: pode descer um nível; escrever o porquê.
- Acessibilidade que impede alguém de usar a função (ex.: só funciona com mouse) é pelo menos **alta**.
- Na dúvida entre dois níveis, escolher o mais alto e escrever a dúvida no relato.

## No GitHub
Se o projeto tem rótulos de gravidade, usar. Se não tem, escrever a gravidade no começo de "O que aconteceu". Criar rótulos novos é decisão de quem cuida do repositório (skill `github-estrutura`).

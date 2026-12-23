# Formulário

O formulário é a parte do site simples que mais quebra: o envio some, chega lixo de robô, ou a pessoa não entende o erro. Esta página cobre o mínimo para ele funcionar e respeitar quem preenche.

## Campos
- Pedir só o que vai ser usado. Cada campo a mais é menos gente terminando e mais dado pessoal para cuidar (LGPD, art. 6º, III).
- Cada campo com `<label>` ligado ao campo (atributo `for` igual ao `id`). Placeholder não substitui rótulo (WCAG 2.2, critério 3.3.2).
- Tipo certo no `input` (`email`, `tel`, `number`): o celular abre o teclado certo e o navegador ajuda a validar.
- `autocomplete` nos campos comuns (nome, e-mail, telefone) para o navegador preencher.
- Campo obrigatório marcado no rótulo com texto, não só com cor.

## Validação dos dois lados
- No navegador (`required`, `type`, `minlength`, `pattern`): ajuda a pessoa a corrigir antes de enviar.
- No servidor ou no serviço que recebe: obrigatória. A MDN avisa que a validação do navegador é fácil de contornar e que o servidor nunca deve confiar no que vem do cliente.
- Mensagem de erro ao lado do campo, em texto, dizendo o que corrigir ("Informe um e-mail no formato nome@dominio"), conforme o critério 3.3.1 da WCAG 2.2.

## Proteção contra robôs
Comece pelo mais leve e suba só se chegar lixo:
1. Campo escondido que pessoas não veem e robôs preenchem; envio com ele preenchido é descartado no servidor.
2. Limite de envios por endereço no servidor ou no serviço.
3. Desafio (captcha) só se os dois acima não bastarem; ele atrapalha pessoas com deficiência, então escolha um com alternativa acessível.

## Privacidade
- Frase curta perto do botão: para que os dados servem e quem recebe (ex.: "Usamos seu e-mail só para responder este contato.").
- Link para a política de privacidade da empresa, se existir. Se não existir, avise a pessoa; não invente uma.
- Envio sempre por HTTPS.
- Não mandar o conteúdo do formulário para ferramenta de análise ou anúncio.

## Depois do envio
- Mensagem de sucesso clara na própria página ou numa página de obrigado.
- Falhou o envio: mensagem dizendo que não foi e o que fazer (tentar de novo, ou outro contato), sem apagar o que a pessoa digitou.
- Botão desabilitado enquanto envia, para não mandar duas vezes.

## Como testar (passo 4)
| Teste | Esperado |
|---|---|
| Envio completo e válido | Chega ao destino; aparece a mensagem de sucesso |
| Campo obrigatório vazio | Erro ao lado do campo; nada é enviado |
| E-mail inválido | Erro ao lado do campo |
| Envio direto ao servidor sem passar pela página (ex.: `curl` com campo vazio) | Recusado pelo servidor |
| Campo escondido preenchido | Descartado, sem erro visível para robô |
| Só teclado, do primeiro campo ao botão | Dá para preencher e enviar; o foco aparece |

## Fontes
Conferidas em 12/12/2026.
- [MDN, Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation).
- [MDN, elemento form](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/form).
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/): 3.3.1 Identificação de erro e 3.3.2 Rótulos ou instruções (nível A), 2.1.1 Teclado (nível A).
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 6º, III.

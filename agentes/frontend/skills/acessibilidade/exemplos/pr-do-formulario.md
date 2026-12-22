# Exemplo: PR do formulário de contato

> **Caso fictício.** O projeto, o HTML e os resultados foram inventados para mostrar o formato. A saída do script foi gerada de verdade, rodando `scripts/checar-html.py` num arquivo de teste com esses problemas.

## Passo 2, primeira rodada do script
```
$ python3 scripts/checar-html.py contato.html
contato.html:1	erro	html-sem-lang	<html> sem lang (ex.: lang="pt-BR")
contato.html:6	aviso	titulo-pula-nivel	h1 seguido de h3
contato.html:7	erro	img-sem-alt	src="banner.jpg" (use alt="" se for decorativa)
contato.html:8	erro	campo-sem-rotulo	<input name="email"> sem <label> ligado
contato.html:9	erro	botao-sem-nome	<button> sem texto, alt ou aria-label
contato.html	4 erro(s), 1 aviso(s)
```
Correções: `lang="pt-BR"`; `alt=""` no banner (o UX anotou como decorativo); `<label for="email">E-mail</label>`; `aria-label="Fechar"` no botão do X; `h3` virou `h2`, como na anotação do UX.

## Passo 2, segunda rodada
```
$ python3 scripts/checar-html.py contato.html
contato.html	0 erro(s), 0 aviso(s)
```

## Entrega (seção do PR)
### Acessibilidade
- Script: `checar-html.py`: 0 erros, 0 avisos (saída acima, antes e depois)
- Lighthouse, acessibilidade: apontou contraste no texto de ajuda; a cor não é do token aprovado, troquei pelo `cor-texto-secundario`
- Teclado: tarefa "enviar mensagem" concluída só com teclado: sim; foco vai para o primeiro campo com erro
- Zoom 200% e 320 px: ok
- Reduzir movimento: não se aplica (sem animação)
- Anotações do UX: todas implementadas
- O que não testei: leitor de tela real; Safari

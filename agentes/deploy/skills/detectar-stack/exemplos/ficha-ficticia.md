# Exemplo: ficha de stack

> **Caso fictício.** Projeto, domínio e números inventados para mostrar a forma. O domínio `.example` é reservado para exemplo (RFC 2606).

## Pedido
"Preciso publicar a nova versão do site da padaria-modelo.example. Não sei em que foi feito."

## Passo 2, saída do detector
```
$ python3 scripts/detectar_stack.py ./site-padaria
Pasta: ./site-padaria
Stack: Node.js Astro [npm] versão 20
  provas: package.json; package.json: dependência astro; package-lock.json: gerenciador npm
  build: astro build
  test: vitest
Hospedagem indicada: Netlify (netlify.toml)
Atenção: .env na pasta: confira se está no .gitignore (o conteúdo não foi lido)
```

## Passos 3 e 4
- Uma stack só: sem pergunta extra.
- `.env` está no `.gitignore` (conferido com `git check-ignore .env`).
- Não há `start`: site estático gerado por build, faz sentido.

## Ficha entregue
```
Projeto: site-padaria @ v1.4.0
Stack: Node.js / Astro (prova: package.json)
Runtime: Node 20 (prova: .nvmrc)
Gerenciador: npm (prova: package-lock.json)
Build: astro build | Start: não definido no projeto (site estático)
Empacotamento: nenhum
Hospedagem: Netlify (prova: netlify.toml; confirmado pela pessoa)
Caminho mais curto: site com build; a Netlify roda o build e publica a pasta dist/
Atenção: .env local, fora do repositório (ok)
O que não conferi: não rodei o build; não abri o painel da Netlify
```

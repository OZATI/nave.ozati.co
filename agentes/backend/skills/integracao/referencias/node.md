# Integração em Node

## Ler a chave
```js
const FRETE_API_KEY = process.env.FRETE_API_KEY;
if (!FRETE_API_KEY) {
  throw new Error("falta FRETE_API_KEY"); // erro na partida, sem mostrar valor
}
```
- `process.env` está na [documentação do process](https://nodejs.org/api/process.html).
- Para carregar um `.env` no desenvolvimento, o Node tem a opção `--env-file=.env` (e `--env-file-if-exists`) na [linha de comando](https://nodejs.org/api/cli.html). Se o projeto já usa outra biblioteca para isso, siga o projeto.
- Projeto com front-end (Next.js, Vite e parecidos): variável com prefixo público vai parar no navegador. Chave secreta fica só no servidor, sem esse prefixo; confira a regra do framework na documentação dele.
- Nunca `console.log` no valor.

## Tempo limite
- `fetch` do Node: passe `signal: AbortSignal.timeout(<milissegundos>)` ([MDN, AbortSignal.timeout](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static)).
- SDK oficial do serviço: procure a opção de tempo limite e de novas tentativas na documentação dele e deixe explícito no código.

## Simular o serviço no teste
- Simule na borda do **nosso** módulo de integração (ex.: `frete.cotar()`), com a ferramenta que o projeto já usa (`jest.mock`, `vi.mock`, `mock` do `node:test`).
- A resposta simulada copia a forma da documentação oficial. Confira com uma chamada real no modo de teste do serviço.

## Esqueleto do módulo isolado (ilustrativo)
```js
class FreteIndisponivel extends Error {}

/** Única função que o resto do sistema chama para cotar frete. */
async function cotar(cepDestino, pesoGramas) {
  // fetch com AbortSignal.timeout, nova tentativa só onde é seguro, validação da resposta
}

module.exports = { cotar, FreteIndisponivel };
```

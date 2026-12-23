# API em Node

O projeto manda: siga a estrutura e o executor de testes que já existem (Jest, Vitest, `node:test`). Esta página só aponta como o teste chama a rota pela porta da frente.

## Cliente de teste
| Situação | O que usar | Documentação |
|---|---|---|
| Express ou outro app que vira servidor HTTP do Node | [supertest](https://github.com/ladjs/supertest) (MIT): `request(app).post(...)` | README do repositório |
| Outro framework (Fastify, NestJS e parecidos) | o cliente de teste que os testes vizinhos já usam | documentação oficial do framework |

## Forma de um teste (Jest com supertest, ilustrativo)
```js
const request = require("supertest");
const { app } = require("../src/app");

test("cancelar reserva de outra pessoa devolve 404", async () => {
  const resposta = await request(app)
    .post(`/reservas/${reservaDaAna.id}/cancelamento`)
    .set("Authorization", `Bearer ${tokenDoBruno}`)
    .send({ motivo: "teste" });

  expect(resposta.status).toBe(404);
  expect(resposta.text).not.toContain("motivo");
});
```
- Exporte o `app` sem chamar `listen`, para o teste não abrir porta.
- Dados de teste vêm das funções de preparo do projeto (`beforeEach`, *factories*); nada de banco real.
- O valor esperado vem do contrato.

## Onde costuma ficar cada coisa
- Rota: pasta `routes/` ou `controllers/`.
- Regra de negócio: `services/` ou equivalente, chamado pela rota.
- Validação de entrada: a biblioteca que o projeto já usa (zod, joi, class-validator, schema do Fastify).
- Comando de teste: o script `test` do `package.json`; o CI pode usar outro, veja o workflow.

## Rodar só o que importa enquanto trabalha
- Jest: `npx jest caminho/do/arquivo -t "cancelar"` (opção `--testNamePattern`, ver a [CLI do Jest](https://jestjs.io/docs/cli)).
- Antes do PR, rode a suíte inteira com o script do projeto.

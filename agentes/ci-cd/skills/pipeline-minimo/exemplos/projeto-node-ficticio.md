# Exemplo: pipeline mínimo num projeto Node

> **Exemplo fictício.** O projeto "agenda-exemplo", os comandos, os tempos e os links abaixo são inventados para mostrar a forma. Não são resultado de rodada real.

## Pedido
"O agenda-exemplo não tem CI. Quero que todo PR rode os testes."

## Passo 1, lista de comandos
| Etapa | Comando | De onde veio |
|---|---|---|
| Instalar | `npm ci` | `package-lock.json` existe |
| Lint | `npm run lint` | `scripts.lint` do `package.json` |
| Build | `npm run build` | `scripts.build` do `package.json` |
| Teste | `npm test` | `scripts.test` do `package.json` |

## Passo 2, rodada no terminal
- `npm ci`: passou.
- `npm run lint`: passou.
- `npm run build`: passou.
- `npm test`: 1 teste falhou (`datas.test.js`, fuso horário). Combinado com a pessoa: corrigir num PR separado antes de ligar o CI.

## Passo 4, arquivo
Copiado de `skills/github-estrutura/modelos/workflows/ci.yml`, com `npm run build` acrescentado e o bloco `concurrency`.

## Entrega
```
Pipeline mínimo: GitHub Actions, arquivo .github/workflows/ci.yml
Passos: instalar, lint, build, teste
Primeira rodada: (link da rodada) · passou · 2 min 10 s (valor fictício)
Ficou de fora: teste como usuário, deploy
O que não conferi: rodada em Windows; ganho de tempo do cache na segunda rodada
```

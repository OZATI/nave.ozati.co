# Ler e classificar falhas

Cada falha recebe uma classe e uma evidência. A classe decide para onde ela vai.

## Classes
| Classe | Sinais | Evidência a guardar | Para onde vai |
|---|---|---|---|
| **Falha real** | Falha do mesmo jeito em toda rodada; a mensagem mostra valor esperado diferente do obtido; a mudança do PR mexe no código testado | Mensagem da falha e as duas rodadas | `relato-bug` e PR reprovado |
| **Instável** (*flaky*) | Passa numa rodada e falha em outra sem mudança de código; depende de hora, ordem, rede ou espera fixa | As duas rodadas com resultados diferentes | Pendência para o dono do teste; PR não aprova "por sorte" |
| **Ambiente** | Erro antes do teste começar: conexão recusada, variável faltando, porta ocupada, versão errada da linguagem, dependência não instalada | A primeira linha do erro e o que falta | Arrumar o ambiente e rodar de novo; se é do CI, avisar CI/CD |
| **Teste desatualizado** | O comportamento mudou de propósito no PR e o teste ainda espera o antigo | Trecho do PR ou da tarefa que pede o comportamento novo | Quem fez o PR atualiza o teste; QA confere de novo |
| **Pulado sem motivo** | Teste marcado como pulado sem explicação na saída | Nome do teste | Pergunta ao dono; não bloqueia sozinho, mas aparece na entrega |

A documentação do pytest define teste instável como aquele que falha de forma intermitente, sem comportamento determinístico; Playwright e outras ferramentas têm opção de repetir testes que falham. Repetição automática ajuda a **achar** o instável, não a aprovar o PR: se o teste só passou na repetição, ele continua na lista.

## Ordem para investigar
1. Ler a **primeira** falha, não a última. Muitas vezes as outras são consequência.
2. Separar erro de preparo (fixture, setup, `beforeAll`) de falha de asserção.
3. Rodar de novo só as falhas (`pytest --lf`, ou o nome do teste no filtro da ferramenta).
4. Rodar a falha sozinha. Passa sozinha e falha junto com as outras: suspeita de teste que depende de outro (estado compartilhado).
5. Comparar com a `main`: falha também na `main`? Então não foi o PR, mas continua sendo problema; abrir relato separado.

## Frases que não entram na entrega
- "Deve passar no CI." Rodou ou não rodou.
- "Falha conhecida." Conhecida por quem, com relato onde?
- "Só um teste falhou." Um teste falhando é reprovado.

## Fontes
- [pytest, Flaky tests](https://docs.pytest.org/en/stable/explanation/flaky.html).
- [Playwright, Retries](https://playwright.dev/docs/test-retries).
- [pytest, Cache (`--lf`)](https://docs.pytest.org/en/stable/how-to/cache.html).

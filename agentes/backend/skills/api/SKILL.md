---
name: api
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Cria ou muda uma rota de API (um endereço que outro sistema ou a tela chama para ler ou gravar dados) com o teste escrito junto. Use quando pedirem um endpoint novo, quando uma rota que já existe precisa mudar de entrada, saída ou regra, ou quando uma rota está sem teste.
---

# API · skill do Backend

Uma rota de API é a porta por onde a tela, o aplicativo ou outro sistema pede e grava dados. A palavra que guia esta skill é **contrato**: antes do código, fica escrito o que a rota recebe, o que devolve e como erra; depois, um teste prova cada linha desse contrato.

## Quando usar
- Endpoint novo (ex.: "listar pedidos do cliente", "cancelar uma reserva").
- Mudança numa rota que já existe: campo novo, regra nova, outro formato de erro.
- Rota em produção sem teste, antes de mexer nela.

Não é esta skill: mudar tabela do banco (use `migracao`), ligar um serviço de fora (use `integracao`), funcionalidade inteira da tela ao banco num projeto pequeno (é a `fatia-completa`, do Full stack).

## Regras
- Ler o contrato atual antes de mudar: especificação OpenAPI, se houver; senão, as rotas vizinhas e os testes.
- Seguir o jeito do projeto (nomes, pastas, formato de erro). A skill só decide quando o projeto não decidiu.
- Escrever o teste junto com o código, um comportamento por vez: teste vermelho, código mínimo, teste verde.
- Testar pela porta da frente: o teste faz a chamada HTTP pelo cliente de teste do framework e olha a resposta.
- Mudança que quebra quem já usa a rota (tirar campo, mudar tipo, mudar significado) espera o ok do Tech Lead e de quem consome.
- Toda rota confere quem chama e se essa pessoa pode ver ou mudar **aquele** registro.
- Devolver só os campos que quem chama precisa; dado pessoal no mínimo necessário (LGPD, art. 6º, III).
- Segredo fica em variável de ambiente ou cofre; log e mensagem de erro saem sem senha, token ou dado pessoal.

## Passo a passo
1. **Ler o que existe.** Achar a especificação, a rota mais parecida e o teste dela. Anotar a stack e o comando de teste do projeto (`package.json`, `pyproject.toml`, `Makefile` ou o workflow do CI).
   **Pronto quando:** você sabe onde a rota nova vai morar, qual rota serve de modelo e qual comando roda os testes, e esse comando rodou uma vez na branch sem a sua mudança.
2. **Escrever o contrato.** Preencher a tabela de [contrato-e-erros.md](referencias/contrato-e-erros.md): método, caminho, quem pode chamar, entrada, saída de sucesso e cada erro com o seu código HTTP.
   **Pronto quando:** a tabela está no PR em rascunho ou na tarefa; se a mudança quebra quem já usa, o Tech Lead deu ok.
3. **Primeiro teste vermelho.** Um teste do caminho feliz, chamando a rota pelo cliente de teste da stack ([python.md](referencias/python.md) ou [node.md](referencias/node.md)).
   **Pronto quando:** o teste roda e falha pelo motivo certo (rota não existe ou resposta diferente), e não por erro de importação ou configuração.
4. **Código mínimo até o verde.** Só o necessário para esse teste passar. Regra de negócio fica fora do arquivo da rota, numa função que a rota chama.
   **Pronto quando:** o teste do passo 3 passa e os testes que já existiam continuam passando.
5. **Um erro por vez.** Para cada linha de erro do contrato: teste vermelho, código, verde. No mínimo: entrada inválida, sem login, login sem permissão e registro de outra pessoa.
   **Pronto quando:** cada linha de erro do contrato tem um teste que passa, e o teste de "registro de outra pessoa" prova que a rota não entrega o dado.
6. **Arrumar e documentar.** Com tudo verde, melhorar nomes e tirar repetição sem mudar comportamento. Atualizar a especificação OpenAPI ou o documento de rotas do projeto. Conferir os logs da rota.
   **Pronto quando:** a suíte inteira passa depois da arrumação, a documentação mostra a rota como ela é e o log não mostra segredo nem dado pessoal.
7. **Abrir o PR.** Seguir a skill compartilhada [github-estrutura](../../../../skills/github-estrutura/SKILL.md): um assunto por PR, contrato no texto, saída real dos testes colada.
   **Pronto quando:** o PR está aberto com o contrato, a saída dos testes e a lista do que não foi testado.

## Entrega
Texto curto no PR e na conversa:

```markdown
**Rota:** <MÉTODO> <caminho>  ·  **Quem pode chamar:** <papel>
**Contrato:** <tabela do passo 2>
**Testes:** <comando> → <resumo da saída real, ex.: "14 passed">
**Quebra quem já usa?** não | sim, com ok de <quem>
**O que não testei:** <ex.: carga, limite de requisições, chamada real ao banco de produção>
```

Se um teste não rodou, a entrega diz "não rodei" e o motivo. Nunca "deve passar".

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/contrato-e-erros.md](referencias/contrato-e-erros.md) | No passo 2, para montar o contrato e escolher o código HTTP de cada erro |
| [referencias/python.md](referencias/python.md) | Projeto em Python (FastAPI, Django, Flask): cliente de teste e onde fica cada coisa |
| [referencias/node.md](referencias/node.md) | Projeto em Node (Express, NestJS e parecidos): cliente de teste e onde fica cada coisa |
| [referencias/seguranca-da-rota.md](referencias/seguranca-da-rota.md) | No passo 5, para a lista do que toda rota precisa barrar |
| [exemplos/rota-cancelar-reserva.md](exemplos/rota-cancelar-reserva.md) | Para ver um contrato, os testes e a entrega no formato certo |

## Fora do escopo
- Mudar tabela ou índice do banco: skill `migracao`.
- Chamar serviço externo de dentro da rota: skill `integracao`.
- Desenho de arquitetura (microsserviços, filas, cache distribuído): Tech Lead.
- Teste de carga e ajuste de desempenho em produção.
- Subir para produção: Deploy, com ok de uma pessoa.

## Fontes
Conferidas em 12/12/2026.
- [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110): métodos idempotentes (seção 9.2.2) e códigos de status (seção 15).
- [RFC 9457, Problem Details for HTTP APIs](https://www.rfc-editor.org/rfc/rfc9457): formato `application/problem+json` para erro.
- [RFC 6585](https://www.rfc-editor.org/rfc/rfc6585): código 429 Too Many Requests.
- [OpenAPI Specification](https://spec.openapis.org/oas/latest.html): formato da especificação de rotas.
- [OWASP API Security Top 10, 2023](https://owasp.org/API-Security/editions/2023/en/0x11-t10/).
- [Lei 13.709/2018, LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), art. 6º, III (necessidade).
- Teste vermelho, verde e teste pela interface pública: ideia da skill [tdd](https://github.com/mattpocock/skills/tree/main/skills/engineering/tdd) de Matt Pocock (MIT), resumida com as nossas palavras.
- Livros do Backend: *Designing Data-Intensive Applications* (Kleppmann) e *Release It!* (Nygard), ver o `AGENTE.md`.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: contrato antes do código, teste vermelho e verde por comportamento, referências por stack e exemplo fictício |

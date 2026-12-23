---
name: fatia-completa
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Entrega uma funcionalidade inteira, da tela ao banco, em uma fatia fina que a pessoa já consegue usar, testada de ponta a ponta antes do PR. Use quando o projeto é pequeno e não compensa dividir entre Frontend e Backend, quando pedirem "uma tela que salva X", ou quando uma funcionalidade nova precisa sair funcionando de ponta a ponta.
---

# Fatia completa · skill do Full stack

Uma fatia completa é um pedaço fino de funcionalidade que atravessa todas as camadas (tela, rota, regra, banco) e já funciona para quem usa, como cortar um bolo de cima a baixo em vez de servir só a cobertura. A palavra que guia é **fatia vertical**: a primeira fatia é a mais fina que liga tudo (um *tracer bullet*), e cada fatia seguinte engorda o que já funciona.

## Quando usar
- Projeto pequeno, com uma pessoa (ou um agente) fazendo tela e servidor.
- Pedido do tipo "o cliente precisa conseguir cadastrar, ver e editar X".
- Funcionalidade nova num sistema pequeno que já existe.

Não é esta skill: projeto grande, com Frontend e Backend separados (chame o Tech Lead para dividir); site sem banco (use `site-simples`); só uma rota, só uma migração ou só uma integração (skills do Backend, abaixo).

## Regras
- Uma fatia por vez, cada uma utilizável pela pessoa. Nunca "toda a tela" e depois "todo o servidor".
- Fatia que passa de um dia de trabalho é grande demais: dividir e avisar.
- A parte do servidor segue as skills do Backend, sem repetir aqui:
  - rota: [api](../../../backend/skills/api/SKILL.md) (contrato, teste vermelho e verde);
  - tabela: [migracao](../../../backend/skills/migracao/SKILL.md) (sempre com volta);
  - serviço de fora: [integracao](../../../backend/skills/integracao/SKILL.md) (chave em variável de ambiente).
- Usar a stack que a empresa já usa; sem stack, HTML, CSS e um backend leve.
- Texto da tela com tradução, se o projeto tem dois idiomas: skill compartilhada [traducao-pt-en](../../../../skills/traducao-pt-en/SKILL.md).
- O teste de ponta a ponta usa a tela como a pessoa usa: pelo texto e papel dos elementos, não por classe CSS.
- Segredo em variável de ambiente ou cofre; o que vai para produção espera o ok de uma pessoa.

## Passo a passo
1. **Escrever a história e cortar as fatias.** Uma frase "quem, quer o quê, para quê" e a lista de fatias, da mais fina à mais gorda, com [cortar-fatias.md](referencias/cortar-fatias.md).
   **Pronto quando:** cada fatia tem um critério de aceite que dá para testar na tela, cabe em menos de um dia, e a pessoa aprovou a ordem.
2. **Escrever o teste de ponta a ponta da fatia 1.** O que a pessoa faz na tela e o que ela vê no fim. Ver [ponta-a-ponta.md](referencias/ponta-a-ponta.md).
   **Pronto quando:** o teste roda e falha porque a funcionalidade não existe (vermelho), e não por erro de configuração.
3. **Banco, se a fatia precisa.** Migração com ida e volta testadas, pela skill `migracao`.
   **Pronto quando:** a migração passou em ida, volta e ida no banco local.
4. **Servidor.** A rota da fatia, pela skill `api`: contrato, teste da rota, código mínimo.
   **Pronto quando:** os testes da rota passam, incluindo "sem login" e "registro de outra pessoa".
5. **Tela.** O mínimo para a fatia: formulário ou lista, mensagens de carregando, vazio e erro. Validação na tela para ajudar a pessoa, e a mesma regra no servidor.
   **Pronto quando:** o teste de ponta a ponta do passo 2 passa (verde) e as três mensagens (carregando, vazio, erro) aparecem quando provocadas.
6. **Conferir no navegador.** Abrir a tela no navegador integrado, fazer o caminho da fatia, tirar print no computador e no celular.
   **Pronto quando:** os prints mostram a fatia funcionando nos dois tamanhos e a suíte inteira do projeto passa.
7. **Abrir o PR e passar ao QA.** Um PR por fatia, pela skill compartilhada [github-estrutura](../../../../skills/github-estrutura/SKILL.md), com print e saída dos testes. O QA confere antes do Deploy.
   **Pronto quando:** o PR está aberto com print, saída dos testes e a próxima fatia anotada; o QA foi chamado.

Repetir os passos 2 a 7 para a próxima fatia.

## Entrega
```markdown
**História:** <quem, quer o quê, para quê>
**Fatia:** <n de m>, <o que a pessoa já consegue fazer>
**Mudou:** banco <sim/não> · rota <método e caminho> · tela <qual>
**Teste ponta a ponta:** <comando> → <saída real>
**Suíte inteira:** <comando> → <saída real>
**Prints:** computador e celular, anexos
**Próxima fatia:** <qual>
**O que não conferi:** <ex.: navegador Safari, volume grande de registros>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/cortar-fatias.md](referencias/cortar-fatias.md) | No passo 1, para dividir a funcionalidade em fatias finas |
| [referencias/ponta-a-ponta.md](referencias/ponta-a-ponta.md) | Nos passos 2 e 6, para escrever e rodar o teste que usa a tela |
| [referencias/stack-leve.md](referencias/stack-leve.md) | Projeto sem stack definida, para escolher o mínimo |
| [exemplos/agenda-de-aulas.md](exemplos/agenda-de-aulas.md) | Para ver uma funcionalidade cortada em fatias e a entrega da primeira |

## Fora do escopo
- Dividir um projeto grande entre astronautas: Tech Lead.
- Desenho visual e marca: Design.
- Rodar em produção: Deploy, depois do ok de uma pessoa e do QA.
- Repetir aqui o detalhe de API, migração e integração: está nas skills do Backend.

## Fontes
Conferidas em 12/12/2026.
- Fatia vertical, *tracer bullet* e teste vermelho e verde: skill [tdd](https://github.com/mattpocock/skills/tree/main/skills/engineering/tdd) de Matt Pocock (MIT), resumida com as nossas palavras. O termo *tracer bullet* vem do livro *The Pragmatic Programmer* (Hunt e Thomas), que está nas referências do Full stack.
- [Playwright, Best Practices](https://playwright.dev/docs/best-practices): testar o que a pessoa vê, localizar por papel e texto, testes isolados.
- [MDN, Client-side form validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation): validação no navegador não substitui a do servidor.
- Livro do Full stack: *Refactoring* (Fowler), melhorar em passos pequenos depois do verde.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: fatias verticais finas, teste de ponta a ponta antes do código, servidor pelas skills do Backend, exemplo fictício |

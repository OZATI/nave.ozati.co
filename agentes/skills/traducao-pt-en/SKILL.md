---
name: traducao-pt-en
versao: 0.2.0
licenca: MIT
idioma: pt-BR
description: Prepara um software para português (pt-BR) e inglês (en) no nível do código, não só do HTML. Tira os textos do código, cria chaves, trata plural, gênero, datas, números e moeda, e liga a extração e a checagem no CI, com a biblioteca certa para a stack (Python, React, Angular, Node, mobile). Use ao começar um projeto que terá dois idiomas, ao adicionar o inglês a um sistema que já existe, ou quando aparecer texto sem tradução.
---

# Tradução PT/EN no software · skill da NAVE

Traduzir não é trocar o HTML de uma página por outra. É fazer o sistema inteiro (telas, mensagens de erro, e-mails, notificações, API e banco) buscar cada texto pelo idioma da pessoa. O nome técnico é **internacionalização** (i18n: preparar o código) e **localização** (l10n: escrever cada idioma).

## Quando usar
1. Projeto novo que terá PT e EN: antes da primeira tela.
2. Sistema existente que vai ganhar o inglês.
3. Revisão: apareceu texto em português na versão em inglês (ou o contrário).
4. Mudança de stack ou de biblioteca de tradução.

## Regras que não mudam
- **Nenhum texto de interface fica escrito no código.** Tudo vira chave em arquivo de tradução.
- **Nunca montar frase juntando pedaços** (`"Você tem " + n + " itens"`). A ordem das palavras muda entre idiomas; use mensagem com variável.
- **Plural e gênero pela regra do idioma**, com o formato ICU (padrão Unicode) ou o equivalente da stack. Português e inglês têm regras de plural diferentes: em português o 0 usa a forma do singular ("0 item"), em inglês usa o plural ("0 items"). Confira com `new Intl.PluralRules("pt-BR").select(0)`.
- **Data, número e moeda pela API de formatação** (`Intl` no JavaScript, Babel no Python), nunca à mão. `1.234,56` no Brasil é `1,234.56` nos EUA.
- **Idioma é dado do usuário:** vem da escolha salva, depois do navegador (`Accept-Language`), depois do padrão do sistema. Código de idioma no padrão BCP 47: `pt-BR`, `en`.
- **A API devolve código, não frase.** Erro sai como `{"codigo": "email_invalido"}` e quem mostra traduz. Texto montado no servidor (e-mail, PDF, push) usa o idioma salvo da pessoa.
- **Conteúdo do banco é outro assunto.** Texto que a empresa cadastra (produto, artigo) se traduz no banco (coluna ou tabela por idioma), não no arquivo de interface.
- **Faltou tradução, o CI acusa.** Chave sem tradução não chega à produção em silêncio.
- **Revisão humana.** Tradução por IA é rascunho; uma pessoa fluente aprova o texto público.

## Passo a passo
1. **Descobrir a stack.** Leia `package.json`, `requirements.txt` ou `pyproject.toml`, `angular.json`, `pubspec.yaml`, projetos Android ou iOS. Abra o arquivo da stack em `stacks/` e siga a biblioteca indicada lá.
   **Pronto quando:** a stack e a biblioteca escolhida estão anotadas, com o link do arquivo de `stacks/` usado.
2. **Inventário.** Busque textos soltos no código (strings entre aspas em componentes, templates, mensagens de erro, e-mails). Anote quantos são e onde. Não traduza ainda.
   **Pronto quando:** há uma lista com o número de textos soltos por pasta ou módulo.
3. **Escolher o idioma-fonte e as chaves.** Defina se o texto original é PT ou EN. Use chaves por significado e lugar (`checkout.botao_pagar`), não pelo texto (`"Pagar agora"`), para a chave não mudar quando o texto mudar.
   **Pronto quando:** idioma-fonte e regra de nome das chaves estão escritos no README ou no CONTRIBUTING.
4. **Ligar a biblioteca.** Configure a biblioteca da stack, o idioma padrão, o idioma de reserva (fallback) e a detecção.
   **Pronto quando:** uma tela de teste troca de `pt-BR` para `en` sem recarregar o código.
5. **Trocar os textos por chaves**, em passos pequenos (uma tela ou um módulo por PR). Plural, gênero e variáveis no formato da biblioteca.
   **Pronto quando:** o módulo do PR não tem texto de interface solto (a busca do passo 2 volta vazia nele).
6. **Formatação.** Troque datas, números e moedas por chamadas da API de formatação com o idioma atual.
   **Pronto quando:** data, número e moeda aparecem no formato de cada idioma nas duas versões.
7. **Extração e checagem no CI.** Rode a extração de chaves e falhe o PR se houver chave nova sem tradução ou chave sobrando (exemplos em cada arquivo de `stacks/`).
   **Pronto quando:** o CI falha num teste com chave sem tradução e passa depois de traduzir.
8. **Teste visual.** Pseudo-localização (texto alongado e com acentos, ex.: `[Ṕáàgàr àgóóràà]`) mostra texto que ficou fora e layout que quebra. Inglês costuma ser mais curto que português; botão pensado em EN pode estourar em PT.
   **Pronto quando:** a pseudo-localização não mostra texto fora nem layout quebrado, com prints no PR.
9. **Revisão de idioma** por pessoa fluente e merge.
   **Pronto quando:** uma pessoa fluente aprovou o texto público no PR.

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [stacks/python.md](stacks/python.md) | gettext, Babel, Django, Flask, FastAPI |
| [stacks/react.md](stacks/react.md) | react-i18next, FormatJS, Lingui, Next.js |
| [stacks/angular.md](stacks/angular.md) | `@angular/localize` e Transloco |
| [stacks/node.md](stacks/node.md) | API e back-end em Node (Express, Nest) |
| [stacks/mobile.md](stacks/mobile.md) | Android, iOS, Flutter, React Native |
| [stacks/outros.md](stacks/outros.md) | Vue, Laravel e o caminho para outra stack |
| [checklist.md](checklist.md) | Revisão antes do PR |

## Entrega
- PR com: textos trocados por chaves, arquivos `pt-BR` e `en`, checagem no CI, prints das duas versões.
- No texto do PR: quantas chaves, o que ficou sem tradução e quem revisou o idioma.

## Fora do escopo
- Traduzir conteúdo cadastrado no banco (produto, artigo): pede modelo de dados próprio, combinado com o Backend.
- Outros idiomas além de PT e EN; o caminho é o mesmo, mas a skill só confere esses dois.
- Publicar texto traduzido por IA sem revisão de pessoa fluente.
- Tradução de marketing e SEO; é do astronauta de Marketing.

## Fontes
- Unicode CLDR (regras de plural e formatos por país): https://cldr.unicode.org/
- Formato de mensagem ICU: https://unicode-org.github.io/icu/userguide/format_parse/messages/
- `Intl` no JavaScript (MDN): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl
- Links oficiais de cada biblioteca ficam no arquivo da stack. A skill aponta para as fontes; não copia a documentação.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.2.0 | Novo padrão NAVE: critério de pronto em cada passo, fora do escopo e fontes |
| 0.1.0 | Primeira versão: regras, passo a passo, stacks e checklist |

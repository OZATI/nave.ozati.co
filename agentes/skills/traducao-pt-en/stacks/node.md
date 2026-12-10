# Node: API e back-end (Express, Nest, filas, e-mails)

## Regra principal
A API devolve **código**, não frase. O cliente (web, app) traduz. O servidor só monta texto quando ele mesmo entrega ao usuário: e-mail, SMS, push, PDF.

```json
{ "erro": { "codigo": "email_invalido", "campo": "email" } }
```

## Quando o servidor precisa de texto
| Peça | Use | Documentação |
|---|---|---|
| Traduções | i18next no Node | https://www.i18next.com/ |
| Formatação | `Intl` nativo (o Node já vem com dados de todos os idiomas) | https://nodejs.org/api/intl.html |
| Mensagens ICU | FormatJS (`intl-messageformat`) | https://github.com/formatjs/formatjs |

```js
import i18next from "i18next";
await i18next.init({
  fallbackLng: "pt-BR",
  supportedLngs: ["pt-BR", "en"],
  resources: { "pt-BR": { translation: ptBR }, en: { translation: en } },
});
const t = i18next.getFixedT(usuario.idioma);      // idioma salvo, não o do servidor
await enviarEmail(usuario.email, t("email.boas_vindas.assunto"), t("email.boas_vindas.corpo", { nome: usuario.nome }));
```

## Escolha do idioma por requisição
1. Idioma salvo no perfil do usuário.
2. Cabeçalho `Accept-Language`.
3. Padrão do sistema.
- Express: o middleware do i18next para HTTP faz a detecção; no Nest, um interceptor ou o pacote de i18n do Nest.
- Jobs em fila e tarefas agendadas não têm requisição: guarde o idioma junto da tarefa.

## Banco
- Interface: arquivo de tradução. Conteúdo cadastrado: tabela de traduções (`produto_traducao(produto_id, idioma, nome, descricao)`) ou coluna JSON por idioma.
- Datas sempre em UTC no banco; fuso e formato só na hora de mostrar.

## Checagem no CI
- Teste que compara as chaves de `pt-BR` e `en` e falha se faltar alguma.
- Teste de e-mail que renderiza cada modelo nos dois idiomas.

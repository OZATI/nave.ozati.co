# Angular: @angular/localize e Transloco

## Dois caminhos
| Caminho | Como funciona | Quando usar | Documentação |
|---|---|---|---|
| `@angular/localize` (oficial) | Um build por idioma; tradução em tempo de build | Site e app em que trocar de idioma pode recarregar a página | https://angular.dev/guide/i18n |
| Transloco | Troca de idioma em tempo de execução, arquivos JSON | Precisa trocar sem recarregar | https://jsverse.gitbook.io/transloco |

## Como fica o código (oficial)
```html
<h1 i18n="@@painel.titulo">Painel</h1>
<span i18n="@@painel.agentes">{count, plural, =0 {nenhum agente} one {1 agente} other {{{count}} agentes}}</span>
<img [src]="logo" i18n-alt="@@painel.logoAlt" alt="Logo da empresa">
```
```ts
const msg = $localize`:@@pedido.enviado:Pedido enviado`;
```
- O `@@id` fixa a chave; sem ele, a chave muda quando o texto muda.

## Fluxo
```bash
ng add @angular/localize
ng extract-i18n --output-path src/locale     # gera messages.xlf
# copie para messages.en.xlf e traduza
```
- No `angular.json`, declare `i18n.sourceLocale` e `i18n.locales` e use `"localize": true` no build.
- Formatação: pipes `date`, `number`, `currency` seguem o `LOCALE_ID` de cada build.

## Checagem no CI
- Rode `ng extract-i18n` no CI e falhe se o arquivo gerado mudou sem o arquivo `en` correspondente.
- O build com `localize` avisa traduções faltando; configure `i18nMissingTranslation: "error"`.

# React: react-i18next, FormatJS, Lingui, Next.js

## Qual biblioteca
| Caso | Use | Documentação |
|---|---|---|
| Padrão, maior comunidade | react-i18next (i18next) | https://react.i18next.com/ · https://www.i18next.com/ |
| Mensagens ICU completas | FormatJS / react-intl | https://formatjs.github.io/docs/react-intl/ |
| Extração automática e arquivos compactos | Lingui | https://lingui.dev/ |
| Next.js (App Router) | next-intl | https://next-intl.dev/docs/getting-started |

Escolha uma só por projeto. Se o projeto já usa uma, siga com ela.

## Como fica o código (react-i18next)
```jsx
import { useTranslation, Trans } from "react-i18next";

export function Carrinho({ itens }) {
  const { t } = useTranslation();
  return (
    <>
      <h1>{t("carrinho.titulo")}</h1>
      <p>{t("carrinho.itens", { count: itens.length })}</p>
      <Trans i18nKey="carrinho.termos" components={{ link: <a href="/termos" /> }} />
    </>
  );
}
```

Arquivos de tradução (plural pelo sufixo do i18next):
```json
// locales/pt-BR/translation.json
{ "carrinho": { "titulo": "Seu carrinho",
  "itens_one": "{{count}} item", "itens_other": "{{count}} itens",
  "termos": "Ao continuar você aceita os <link>termos</link>." } }
```
```json
// locales/en/translation.json
{ "carrinho": { "titulo": "Your cart",
  "itens_one": "{{count}} item", "itens_other": "{{count}} items",
  "termos": "By continuing you accept the <link>terms</link>." } }
```

**Atenção ao zero:** pela regra do Unicode (CLDR), em português o 0 cai na forma `one` ("0 item"); em inglês, cai em `other` ("0 items"). Para mostrar "nenhum item", crie a chave `itens_zero`, que o i18next usa quando `count` é 0.

## Formatação
```js
new Intl.NumberFormat(i18n.language, { style: "currency", currency: "BRL" }).format(1234.5);
new Intl.DateTimeFormat(i18n.language, { dateStyle: "long" }).format(new Date());
```

## Regras para React
- Texto em `alt`, `aria-label`, `placeholder` e `title` também é tradução.
- Nada de `t()` fora de componente sem idioma carregado (em constantes no topo do arquivo, o texto fica preso no idioma do primeiro carregamento).
- Carregue só o idioma em uso (arquivos separados por idioma, carregados sob demanda).
- `<html lang>` acompanha o idioma.

## Checagem no CI
- i18next: [i18next-parser](https://github.com/i18next/i18next-parser) extrai as chaves; falhe se houver diferença entre os arquivos `pt-BR` e `en`.
- Lingui: `lingui extract` e `lingui compile --strict` (falha com tradução faltando).
- FormatJS: `formatjs extract` e comparação das chaves.

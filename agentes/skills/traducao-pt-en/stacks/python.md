# Python: gettext, Babel, Django, Flask, FastAPI

**Base:** o padrão do Python é o gettext (arquivos `.po` para traduzir e `.mo` compilados). O Babel extrai os textos e formata data, número e moeda.

## Biblioteca por framework
| Framework | Use | Documentação |
|---|---|---|
| Python puro, scripts, FastAPI | `gettext` + Babel | https://docs.python.org/3/library/gettext.html · https://babel.pocoo.org/en/latest/ |
| Django | tradução nativa do Django | https://docs.djangoproject.com/en/stable/topics/i18n/translation/ |
| Flask | Flask-Babel | https://python-babel.github.io/flask-babel/ |

## Como fica o código
```python
from gettext import gettext as _, ngettext

print(_("Pedido enviado"))
n = 3
print(ngettext("%(n)d agente ativo", "%(n)d agentes ativos", n) % {"n": n})
```

Formatação com Babel:
```python
from babel.numbers import format_currency
from babel.dates import format_date
from datetime import date

format_currency(1234.5, "BRL", locale="pt_BR")   # R$ 1.234,50
format_currency(1234.5, "USD", locale="en_US")   # $1,234.50
format_date(date(2026, 12, 9), format="long", locale="pt_BR")
```

## Fluxo de arquivos (Babel)
```bash
pybabel extract -F babel.cfg -o messages.pot .     # junta os textos
pybabel init -i messages.pot -d translations -l en # cria o idioma (uma vez)
pybabel update -i messages.pot -d translations     # atualiza depois de mudar o código
pybabel compile -d translations                    # gera os .mo
```

## Django
- `from django.utils.translation import gettext as _, ngettext`; em modelos e campos, `gettext_lazy`.
- Templates: `{% load i18n %}` e `{% translate "Entrar" %}`; com variável, `{% blocktranslate %}`.
- `LocaleMiddleware` escolhe o idioma pela URL, cookie ou `Accept-Language`.
- `django-admin makemessages -l en` e `django-admin compilemessages`.

## FastAPI e APIs
- Leia o `Accept-Language` (ou o idioma salvo do usuário) numa dependência e carregue o catálogo gettext certo por requisição.
- Erros de validação: devolva código e campo; o front traduz.

## Checagem no CI
- Rode `pybabel extract` e `pybabel update`; falhe se o `.po` tiver `msgstr ""` vazio no `en` (busca simples no arquivo) ou se o `git diff` mostrar texto novo não extraído.

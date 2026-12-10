# Outras stacks

| Stack | Use | Documentação |
|---|---|---|
| Vue | vue-i18n | https://vue-i18n.intlify.dev/ |
| Next.js | next-intl | https://next-intl.dev/docs/getting-started |
| Laravel (PHP) | tradução nativa (`__()`, pasta `lang/`) | https://laravel.com/docs/localization |

## Stack que não está aqui
1. Procure a solução oficial da linguagem ou do framework (quase todos têm, muitas vezes baseada em gettext ou ICU).
2. Confira: plural pela regra do idioma, variáveis nomeadas, extração automática, idioma de reserva.
3. Se não houver nada oficial, use gettext (existe para quase toda linguagem) e `Intl`/ICU para formatar.
4. Anote a escolha e o motivo no PR, com o link da documentação.

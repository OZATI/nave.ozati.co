# Mobile: Android, iOS, Flutter, React Native

| Plataforma | Onde ficam os textos | Plural | Documentação |
|---|---|---|---|
| Android | `res/values/strings.xml` (padrão) e `res/values-en/strings.xml` | `<plurals>` | https://developer.android.com/guide/topics/resources/localization |
| iOS / macOS | String Catalog (`Localizable.xcstrings`) no Xcode | variação por plural no catálogo | https://developer.apple.com/documentation/xcode/localizing-and-varying-text-with-a-string-catalog |
| Flutter | arquivos ARB (`app_pt.arb`, `app_en.arb`) com geração de código | ICU | https://docs.flutter.dev/ui/accessibility-and-internationalization/internationalization |
| React Native | react-i18next (ver `react.md`) | sufixo do i18next | https://react.i18next.com/ |

## Android
```xml
<!-- res/values/strings.xml -->
<string name="pedido_enviado">Pedido enviado</string>
<plurals name="agentes">
  <item quantity="one">%d agente</item>
  <item quantity="other">%d agentes</item>
</plurals>
```
```kotlin
getString(R.string.pedido_enviado)
resources.getQuantityString(R.plurals.agentes, n, n)
```

## iOS (SwiftUI)
- `Text("Pedido enviado")` já é chave de tradução; o Xcode coleta os textos no String Catalog a cada build.
- Fora de views: `String(localized: "Pedido enviado")`.

## Regras para mobile
- O idioma do aparelho manda; ofereça troca dentro do app só se o projeto pedir.
- Textos das lojas (descrição, prints) também se traduzem, fora do código.
- Teste com a pseudo-localização do sistema (Android tem idiomas de teste nas opções de desenvolvedor).

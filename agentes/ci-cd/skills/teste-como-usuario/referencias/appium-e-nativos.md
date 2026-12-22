# Appium, Detox, ferramentas nativas e desktop

Quando Playwright e Maestro não servem. Páginas e licenças conferidas em 12/12/2026 (links no fim).

## Qual escolher
| Caso | Ferramenta | Licença |
|---|---|---|
| App React Native | Detox: teste de ponta a ponta "caixa cinza", em JavaScript, para iOS e Android, que acompanha o que o app está fazendo para evitar teste instável | MIT |
| Time já usa Java, Python, Ruby ou .NET para testes, ou precisa de algo que Maestro não alcança | Appium, com clientes em JavaScript, Python, Java, Ruby e .NET | Apache-2.0 |
| App Android nativo, teste junto do código | Ferramentas de teste do Android | da plataforma |
| App iOS nativo, teste junto do código | XCTest e testes de interface do Xcode | da plataforma |
| Desktop Tauri | WebDriver do Tauri (`tauri-driver` no Windows e Linux; no macOS, pelo serviço do WebdriverIO) | do projeto Tauri |
| Desktop Electron | WebdriverIO, Selenium ou Playwright (suporte do Playwright ao Electron é experimental) | MIT / Apache-2.0 |

## Appium, o mínimo
1. Conferir os requisitos do sistema na documentação.
2. Instalar: `npm install -g appium` (a documentação diz que outros gerenciadores não são suportados).
3. Appium vem sem driver. Para Android: `appium driver install uiautomator2`. Precisa do Android SDK com `ANDROID_HOME` e de um JDK com `JAVA_HOME`.
4. Conferir: `appium driver doctor uiautomator2` até mostrar `0 required fixes needed`.
5. Instalar o cliente na linguagem do time e escrever o teste com seletores de acessibilidade (rótulo visível), não por posição na tela.

Para iOS, o driver é outro e exige macOS com Xcode; siga o guia do driver na documentação.

## No CI
- Android: runner Linux com emulador. iOS: runner macOS.
- Guarde log do Appium e prints da falha como artefato.
- Fazenda de aparelhos na nuvem é paga: só com conta da pessoa e ok para gastar.

## Fontes
- Appium, instalação: https://appium.io/docs/en/latest/quickstart/install/
- Appium, driver UiAutomator2: https://appium.io/docs/en/latest/quickstart/uiauto2-driver/
- Appium (licença): https://github.com/appium/appium
- Detox: https://wix.github.io/Detox/ e licença em https://github.com/wix/Detox
- Testes Android: https://developer.android.com/training/testing
- XCTest: https://developer.apple.com/documentation/xctest
- Tauri WebDriver: https://tauri.app/develop/tests/webdriver/
- Testes do Electron: https://www.electronjs.org/docs/latest/tutorial/automated-testing

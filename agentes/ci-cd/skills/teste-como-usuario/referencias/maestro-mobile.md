# Maestro para Android e iOS

Maestro (Apache-2.0) descreve o teste num arquivo YAML curto, um passo por linha, e roda em emulador, simulador ou aparelho físico. Páginas conferidas em 12/12/2026 em docs.maestro.dev (links no fim).

## Começar
| Para | Comando ou ação |
|---|---|
| Instalar a CLI (macOS e Linux) | `curl -fsSL "https://get.maestro.mobile.dev" \| bash` |
| Requisito | Java 17 ou mais novo, com `JAVA_HOME` apontando para ele (`java -version` confere) |
| Rodar um fluxo | `maestro test fluxo.yaml` (com emulador, simulador ou aparelho ligado) |
| Rodar de novo a cada vez que salvar | `maestro test -c fluxo.yaml` |
| Rodar só os fluxos de uma etiqueta | `maestro test pasta/ --include-tags=smoke` |
| Relatório para o CI | `--format=JUNIT` (ou `HTML`) com `--output=<arquivo>` |
| Variável para o fluxo | `-e NOME=valor` |
| Montar o fluxo clicando | Maestro Studio (aplicativo para Windows, macOS e Linux) |

Instalação no Windows e no WSL: siga o guia oficial; muda com as versões.

## Forma de um fluxo
Exemplo no formato da documentação, com nomes fictícios:

```yaml
appId: com.exemplo.agenda
---
- launchApp:
    clearState: true
- tapOn: Entrar
- tapOn: E-mail
- inputText: teste
- tapOn: Continuar
- assertVisible: Minha agenda
```

- `tapOn` procura pelo texto que aparece na tela: é o seletor "visível" que a skill pede.
- `clearState: true` começa do zero, o que mantém cada fluxo isolado.
- Credencial de teste entra por `-e`, vinda do *secret* do CI; nunca escrita no YAML.

## No CI
- O fluxo precisa de um emulador ou simulador rodando no runner. Android roda em runner Linux com emulador; iOS precisa de runner macOS.
- Guarde o relatório JUnit e a pasta de depuração (`--debug-output`) como artefato.
- Maestro Cloud roda fluxos em paralelo na nuvem, integrado a CI como o GitHub Actions. É serviço externo: confira o preço no site e use só com conta da pessoa e ok para gastar.

## Fontes
- Visão geral: https://docs.maestro.dev/
- CLI: https://docs.maestro.dev/maestro-cli
- Instalação: https://docs.maestro.dev/maestro-cli/how-to-install-maestro-cli.md
- Comando `assertVisible`: https://docs.maestro.dev/reference/commands-available/assertvisible
- Comandos e opções: https://docs.maestro.dev/maestro-cli/maestro-cli-commands-and-options
- Primeiro fluxo: https://docs.maestro.dev/get-started/quickstart
- Licença: https://github.com/mobile-dev-inc/Maestro

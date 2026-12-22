# Formas de ligar o espaço

| Forma | Google Drive | OneDrive | Bom para | Cuidado |
|---|---|---|---|---|
| Conector do serviço (MCP) na plataforma do agente | Sim, se a plataforma tiver o conector | Sim, se a plataforma tiver o conector | Listar, criar pasta, gerar link, arquivos pequenos | Vídeo grande pode passar do limite de envio do conector; nesse caso usar rclone |
| rclone (aberto, MIT) | Remoto do tipo `drive` | Remoto do tipo `onedrive` | Vídeo grande, muitos arquivos, conferir com `check` | Precisa estar instalado; login feito uma vez no navegador |
| Pasta sincronizada pelo app do serviço | Google Drive para computador | App do OneDrive | Quem já usa o app; o agente só mexe numa pasta local | Arquivo "só online" pode não estar baixado; conferir antes de editar |
| Só no computador | Não usa nuvem | Não usa nuvem | Material que não pode sair da máquina | Backup fica por conta da pessoa |

## Como escolher
1. Já existe conector do Drive ou do OneDrive ligado neste agente? Use para pastas, links e arquivos pequenos.
2. Os vídeos passam de algumas centenas de MB ou são muitos arquivos? Use rclone para subir e baixar.
3. A pessoa já tem o app do Drive ou do OneDrive sincronizando uma pasta? Trabalhe nessa pasta local e deixe o app subir.

## Ligar com o conector (MCP)
- No OpenBot: procurar o conector do Google Drive ou do OneDrive nas apps ligadas; se faltar, a plataforma mostra o cartão de login.
- Em outras plataformas (Claude Code, Codex, Cursor): instalar o servidor MCP do serviço que a plataforma indicar e fazer o login pelo navegador.
- Conferir listando a raiz e criando a pasta `NAVE Edição`.

## Ligar com o rclone
Comandos em [comandos-rclone.md](comandos-rclone.md). Resumo:
1. `rclone config` → novo remoto → tipo `drive` ou `onedrive` → login no navegador.
2. No Drive, preferir o escopo `drive.file` (o rclone só vê o que ele mesmo criou) quando a pasta `NAVE Edição` for nova. Para ler uma pasta que o cliente já tem, o escopo precisa ser de leitura do Drive (`drive.readonly`) ou completo; combinar com a pessoa.
3. Dar ao remoto um nome que diga o cliente, ex.: `drive-clinica-exemplo`.

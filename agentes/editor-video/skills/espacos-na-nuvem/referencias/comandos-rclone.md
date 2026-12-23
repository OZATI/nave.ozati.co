# Comandos rclone da edição

Troque `REMOTO` pelo nome do remoto do cliente (ex.: `drive-clinica-exemplo`) e os caminhos pelos do projeto. Aspas sempre, porque `NAVE Edição` tem espaço.

| Para | Comando |
|---|---|
| Ver remotos ligados | `rclone listremotes` |
| Listar a raiz | `rclone lsf "REMOTO:"` |
| Criar a pasta do cliente | `rclone mkdir "REMOTO:NAVE Edição/Clinica Exemplo/_marca"` |
| Ver o que vai subir, sem subir | `rclone copy "<pasta do vídeo>" "REMOTO:NAVE Edição/Clinica Exemplo/2026-12/2026-12-12_depoimento-ana" --create-empty-src-dirs --dry-run` |
| Subir a pasta do vídeo | o mesmo comando sem `--dry-run`, com `--progress` |
| Baixar o bruto | `rclone copy "REMOTO:<pasta do cliente com o bruto>" "<pasta do vídeo>/01-arquivo-bruto/video" --progress` |
| Conferir se os dois lados batem | `rclone check "<pasta local>" "REMOTO:<pasta>"` |
| Link de compartilhamento | `rclone link "REMOTO:<arquivo ou pasta>"` |
| Tamanho de uma pasta | `rclone size "REMOTO:<pasta>"` |

## Notas
- `--create-empty-src-dirs`: sem ele, as pastas vazias do padrão (ex.: `03-motion` sem nada) não aparecem na nuvem.
- `rclone copy` não apaga nada no destino. `rclone sync` e `rclone move` apagam ou tiram arquivos: só com ok da pessoa.
- `rclone link` cria link que qualquer pessoa com o endereço abre, conforme o serviço. Para link restrito a pessoas, criar pelo conector ou pela tela do Drive/OneDrive.
- Envio interrompido: rodar o mesmo `copy` de novo; o rclone pula o que já subiu igual.

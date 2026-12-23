---
name: espacos-na-nuvem
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Liga o Editor de Vídeo ao espaço onde o cliente guarda os arquivos (Google Drive, OneDrive ou pasta no computador), cria a pasta raiz da edição e sobe ou baixa projetos de vídeo sem apagar nada. Use no onboarding do agente, quando o material bruto chegar por link do Drive ou do OneDrive, quando for entregar os vídeos editados na nuvem ou quando a pessoa pedir um link para compartilhar.
---

# Espaços na nuvem

O espaço é o lugar onde mora a pasta `NAVE Edição` de um cliente: no Google Drive, no OneDrive ou no computador. A palavra que guia esta skill é **copiar, nunca espelhar**: arquivo sobe e desce por cópia, e nada some de um lado porque sumiu do outro.

## Quando usar
- Onboarding do agente: escolher o espaço e criar a pasta raiz.
- O bruto chegou por link do Drive ou do OneDrive.
- Entregar os vídeos editados e as descrições na nuvem.
- A pessoa pediu um link para mandar a alguém.

O desenho das pastas de cada vídeo é da skill `organizar-projeto-video`.

## Regras
- Usar o caminho mais simples que já existe aqui, nesta ordem: conector do serviço (MCP) ligado no agente, depois `rclone`, depois a pasta que o app do Drive ou do OneDrive já sincroniza no computador. Ver [formas-de-ligar.md](referencias/formas-de-ligar.md).
- Pedir acesso só à pasta `NAVE Edição` quando o serviço permitir, e não ao Drive inteiro.
- Copiar com `rclone copy`. O comando `rclone sync` apaga no destino o que não existe na origem, então só roda com ok da pessoa e depois de um `--dry-run` mostrado a ela.
- Rodar todo envio grande primeiro com `--dry-run` e mostrar quantos arquivos e quanto espaço vão.
- Criar link de compartilhamento só quando a pessoa pedir, com o menor acesso possível (só leitura, só para quem ela disser).
- Em saúde e em qualquer vídeo com rosto de cliente ou paciente: link nunca público, e conferir com a pessoa se há autorização de imagem.
- Guardar token e senha no cofre da plataforma. O `projeto.json` e as descrições não levam segredo.

## Passo a passo
1. **Escolher o espaço.** Perguntar onde o cliente guarda os arquivos: Google Drive, OneDrive, outro, ou só no computador. Ver o que já está ligado aqui (conectores, `rclone listremotes`, pastas sincronizadas).
   **Pronto quando:** o espaço e a forma de ligar estão escolhidos e anotados na memória do agente.
2. **Ligar.** Seguir a forma escolhida em [formas-de-ligar.md](referencias/formas-de-ligar.md). O login é feito pela pessoa, no navegador.
   **Pronto quando:** listar a raiz do espaço funciona (ex.: `rclone lsf drive-cliente:` mostra as pastas).
3. **Criar a raiz.** Criar `NAVE Edição/<Cliente>/_marca/` no espaço, ou usar a pasta que o cliente já tem e anotar o caminho.
   **Pronto quando:** a pasta aparece na listagem e a pessoa confirmou o caminho.
4. **Trazer o bruto.** Baixar do link ou da pasta do cliente para `01-arquivo-bruto` do vídeo (comandos em [comandos-rclone.md](referencias/comandos-rclone.md)).
   **Pronto quando:** a contagem e o tamanho dos arquivos baixados batem com a origem (`rclone check` sem diferença, ou contagem conferida à mão).
5. **Entregar.** Subir a pasta do vídeo inteira, com as pastas vazias, para o mesmo caminho no espaço do cliente.
   **Pronto quando:** `rclone check` não mostra diferença e a versão aprovada abre pelo navegador.
6. **Compartilhar, se pedido.** Gerar o link da pasta ou do arquivo aprovado com o acesso que a pessoa disse.
   **Pronto quando:** a pessoa recebeu o link e confirmou que abre.

## Entrega
- Espaço usado, caminho da pasta do cliente e do vídeo, e o link se foi pedido.
- Quantos arquivos subiram ou desceram e o tamanho total.
- O que não foi conferido (ex.: "não abri o link numa conta de fora").

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/formas-de-ligar.md](referencias/formas-de-ligar.md) | Passos 1 e 2 |
| [referencias/comandos-rclone.md](referencias/comandos-rclone.md) | Passos 2 a 6, se a forma escolhida for o rclone |

## Fora do escopo
- Organizar as pastas dentro do vídeo: `organizar-projeto-video`.
- Backup da empresa inteira ou migração de Drive para OneDrive: DevOps.
- Comprar mais espaço de armazenamento: decisão da pessoa.

## Fontes
- [rclone: Google Drive](https://rclone.org/drive/) (rclone é MIT)
- [rclone: Microsoft OneDrive](https://rclone.org/onedrive/)
- [rclone: copy](https://rclone.org/commands/rclone_copy/) e [sync](https://rclone.org/commands/rclone_sync/)
- [rclone: link](https://rclone.org/commands/rclone_link/)
- [Google Drive para computador](https://support.google.com/drive/answer/10838124)
- [Sincronizar arquivos com o OneDrive no Windows](https://support.microsoft.com/office/615391c4-2bd3-4aae-a42a-858262e42a49)

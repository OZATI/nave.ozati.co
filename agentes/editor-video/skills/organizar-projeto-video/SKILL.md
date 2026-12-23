---
name: organizar-projeto-video
versao: 0.2.0
licenca: MIT
idioma: pt-BR
description: Faz o onboarding de cada edição e cria a pasta padrão do vídeo (arquivo bruto, referências, motion, vídeos editados por plataforma com versões v1, v2, v3 e descrição para as redes), só com as plataformas que a pessoa pediu. Use quando chegar um vídeo novo para editar, quando a pessoa pedir uma saída extra do mesmo bruto para outra plataforma, quando for salvar uma versão nova ou quando a pasta de um vídeo estiver bagunçada.
---

# Organizar projeto de vídeo

Cada vídeo vira uma pasta com sempre o mesmo desenho, e quem abre acha tudo sem perguntar. A palavra que guia esta skill é **um bruto, várias saídas**: o material bruto entra uma vez, e cada plataforma pedida ganha a sua pasta de vídeos editados e o seu texto.

## Quando usar
- Chegou material novo para editar (vídeo, fotos, áudio).
- A pessoa pediu mais uma plataforma ou formato para um vídeo que já existe.
- Vai salvar uma versão nova (v2, v3...) de um vídeo editado.
- A pasta de um vídeo está fora do padrão e precisa de conferência.

Onde a pasta mora (computador, Google Drive, OneDrive) e como ela sobe ou desce da nuvem é da skill `espacos-na-nuvem`.

## O desenho da pasta
```
<Cliente>/
  _marca/                         logo, fontes, cores, vinhetas (uma vez por cliente)
  AAAA-MM/
    AAAA-MM-DD_nome-do-video/
      01-arquivo-bruto/
        video/                    gravações originais, sem mexer
        img/                      fotos e imagens originais
      02-referencias/             vídeos e prints de inspiração, roteiro, briefing
      03-motion/                  vinhetas, textos animados, projetos do HyperFrames
      04-videos-editados/
        instagram/                só as plataformas pedidas no onboarding
        youtube/
      05-descricao/
        instagram.md              texto + enquadramento de cada formato pedido
        youtube.md
      projeto.json                respostas do onboarding desta edição
```
Detalhes e nomes de arquivo em [estrutura-de-pastas.md](referencias/estrutura-de-pastas.md).

## Regras
- Criar só as pastas de plataforma que a pessoa pediu no onboarding desta edição. Plataforma nova entra quando a pessoa pedir, com o comando `criar` de novo.
- Manter o bruto intocado: editar sempre uma cópia, e o original fica em `01-arquivo-bruto`.
- Salvar cada versão com número novo (`_v1`, `_v2`, `_v3`). A versão anterior fica, para comparar e voltar.
- Dar nome a todo arquivo editado no padrão `AAAA-MM-DD_nome-do-video_plataforma-formato_vN.mp4`.
- Escrever nomes de pasta e arquivo sem acento e sem espaço dentro da pasta do vídeo, para não quebrar no Drive, no OneDrive nem no celular.
- Registrar no `projeto.json` qual versão a pessoa aprovou em cada saída.

## Passo a passo
1. **Onboarding da edição.** Perguntar, uma coisa por vez: nome curto do vídeo, cliente, para quais plataformas e formatos (ex.: Instagram Reels e Stories, YouTube Shorts), prazo e se há referência ou roteiro. Ver [onboarding-da-edicao.md](referencias/onboarding-da-edicao.md).
   **Pronto quando:** a pessoa confirmou a lista de saídas (plataforma e formato).
2. **Criar a pasta.** Rodar `python3 scripts/projeto_video.py criar --raiz "<pasta do cliente>" --video "<nome>" --saidas instagram:reels,stories youtube:shorts`. Pode marcar quantos tipos quiser: um bruto vira várias saídas.
   **Pronto quando:** o script listou as pastas criadas e existe o `projeto.json`.
3. **Guardar o material.** Vídeos em `01-arquivo-bruto/video`, fotos em `01-arquivo-bruto/img`, inspiração e roteiro em `02-referencias`, vinhetas e animações em `03-motion`.
   **Pronto quando:** `python3 scripts/projeto_video.py conferir --projeto <pasta>` mostra a contagem de brutos certa e "OK".
4. **Editar o mestre.** Montar no editor e exportar um mestre em 2K e 24 fps por proporção pedida (vertical, 4:5, horizontal), conforme [render-padrao.md](referencias/render-padrao.md). Se o bruto foi gravado em 30 ou 60 fps, combinar com a pessoa se converte para 24.
   **Pronto quando:** existe um mestre para cada proporção pedida e a pessoa viu um corte curto.
5. **Renderizar cada saída.** Para cada saída: `python3 scripts/projeto_video.py render --projeto <pasta> --saida instagram:reels --entrada <mestre> --executar`. O script usa a resolução da plataforma ([plataformas.md](referencias/plataformas.md)) e salva como a versão seguinte (v1, v2, v3...).
   **Pronto quando:** cada saída pedida tem um arquivo novo na pasta da plataforma, a versão anterior continua lá, e o `ffprobe` mostra a resolução e os 24 fps esperados.
6. **Escrever a descrição.** Preencher `05-descricao/<plataforma>.md`: texto da publicação, hashtags, duração, capa e o enquadramento de cada formato. O texto segue a voz da marca; estratégia e copy longa são do Marketing.
   **Pronto quando:** cada formato pedido tem texto e enquadramento preenchidos.
7. **Aprovar e fechar.** Mostrar a versão e o texto à pessoa. Com o ok, anotar em `projeto.json`, no campo `aprovado`, a versão de cada saída (ex.: `"instagram:reels": "v2"`).
   **Pronto quando:** `conferir` dá "OK" e toda saída pedida tem versão aprovada anotada.

## Entrega
- Caminho da pasta do vídeo (local ou link do Drive/OneDrive).
- Tabela: plataforma, formato, versão aprovada, arquivo.
- O que não foi conferido (ex.: "não vi o vídeo no celular", "duração máxima da plataforma não conferida hoje").

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/estrutura-de-pastas.md](referencias/estrutura-de-pastas.md) | Passos 2 a 4, para nomes de pasta e arquivo |
| [referencias/onboarding-da-edicao.md](referencias/onboarding-da-edicao.md) | Passo 1 |
| [referencias/plataformas.md](referencias/plataformas.md) | Passos 1, 4 e 5: formatos de cada plataforma e quais saem do mesmo mestre |
| [referencias/render-padrao.md](referencias/render-padrao.md) | Passos 4 e 5: padrão 24 fps e 2K, configuração do arquivo |
| [referencias/paginas-oficiais.md](referencias/paginas-oficiais.md) | Antes de entregar: o que Meta, TikTok e Google pedem, com links |
| [scripts/projeto_video.py](scripts/projeto_video.py) | Passos 2, 5 e 7 (`criar`, `render`, `versao`, `conferir`) |
| [exemplos/projeto-ficticio.md](exemplos/projeto-ficticio.md) | Para ver uma pasta pronta |

## Fora do escopo
- Subir, baixar ou compartilhar a pasta na nuvem: `espacos-na-nuvem`.
- Publicar nas redes: fica com a pessoa ou com o Social Media, sempre com ok.
- Estratégia de conteúdo e roteiro: Marketing.

## Fontes
- [Meta: Guia de anúncios, Instagram Reels](https://www.facebook.com/business/ads-guide/update/video/instagram-reels)
- [Meta: especificações de Reels na API do Instagram](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media)
- [TikTok Ads: especificações de vídeo](https://ads.tiktok.com/help/article/video-ads-specifications) e [restrições de vídeo para desenvolvedores](https://developers.tiktok.com/docs/en/content-posting-api-media-transfer-guide)
- [YouTube: codificação recomendada](https://support.google.com/youtube/answer/1722171), [Shorts](https://support.google.com/youtube/answer/10059070) e [Google Ads: especificações de vídeo](https://support.google.com/google-ads/answer/13547298)
- Lista completa em [referencias/paginas-oficiais.md](referencias/paginas-oficiais.md)
- Walter Murch, *In the Blink of an Eye*, 2001 ([Open Library](https://openlibrary.org/books/OL3950486M))

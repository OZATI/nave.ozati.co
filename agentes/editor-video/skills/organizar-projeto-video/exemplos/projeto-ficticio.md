# Exemplo fictício: depoimento de paciente

Cliente, nomes e textos inventados para mostrar a pasta pronta.

Pedido: "Edita o depoimento da Ana para Reels e Stories do Instagram e um Shorts no YouTube."

Os três saem de um só mestre vertical em 2K e 24 fps: Reels e Stories em 1440×2560, Shorts em 1080×1920.

```
NAVE Edição/
  Clinica Exemplo/
    _marca/
      logo/  fontes/  cores.md  vinhetas/
    2026-12/
      2026-12-12_depoimento-ana/
        01-arquivo-bruto/
          video/  IMG_0412.MOV  IMG_0413.MOV
          img/    fachada.jpg
        02-referencias/  roteiro.md  referencia-reels.mp4
        03-motion/       titulo-animado/  lower-third.mov
        04-videos-editados/
          instagram/
            2026-12-12_depoimento-ana_instagram-reels_v1.mp4
            2026-12-12_depoimento-ana_instagram-reels_v2.mp4
            2026-12-12_depoimento-ana_instagram-stories_v1.mp4
          youtube/
            2026-12-12_depoimento-ana_youtube-shorts_v1.mp4
        05-descricao/
          instagram.md
          youtube.md
        projeto.json
```

Não existe pasta `tiktok/`: TikTok não foi pedido. Se a pessoa pedir depois, `criar` roda de novo com `tiktok:video` e só a pasta e o texto novos aparecem.

`projeto.json` depois da aprovação:
```json
{
  "video": "depoimento Ana",
  "pasta": "2026-12-12_depoimento-ana",
  "data": "2026-12-12",
  "saidas": {
    "instagram": {"reels": "9:16", "stories": "9:16"},
    "youtube": {"shorts": "9:16"}
  },
  "render": {"fps": 24, "padrao": "NAVE 24p 2K"},
  "aprovado": {"instagram:reels": "v2", "instagram:stories": "v1", "youtube:shorts": "v1"},
  "criado_por": "organizar-projeto-video 0.2.0"
}
```

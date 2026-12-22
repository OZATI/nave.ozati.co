# Formatos por plataforma e quais saem do mesmo vídeo

Os números vêm de [paginas-oficiais.md](paginas-oficiais.md) (conferidos em 12/12/2026), e o render segue [render-padrao.md](render-padrao.md). No onboarding da edição a pessoa marca quantos tipos quiser. Cada tipo marcado vira uma saída em `04-videos-editados/<plataforma>`.

## Formatos que o script aceita
| Plataforma | Formato (`--saidas`) | Proporção | Render NAVE (24 fps) | Mestre |
|---|---|---|---|---|
| Instagram | `instagram:reels` | 9:16 | 1440×2560 | Vertical |
| Instagram | `instagram:stories` | 9:16 | 1440×2560 | Vertical |
| Instagram | `instagram:feed` | 4:5 | 1440×1800 | 4:5 |
| Facebook | `facebook:reels` | 9:16 | 1080×1920 | Vertical |
| Facebook | `facebook:stories` | 9:16 | 1440×2560 | Vertical |
| Facebook | `facebook:feed` | 4:5 | 1440×1800 | 4:5 |
| TikTok | `tiktok:video` | 9:16 | 1440×2560 | Vertical |
| YouTube | `youtube:shorts` | 9:16 | 1080×1920 (limite do Shorts) | Vertical |
| YouTube | `youtube:video` | 16:9 | 2560×1440 | Horizontal |
| LinkedIn | `linkedin:video` | 1:1 | 1080×1080 | Não conferido na fonte |
| WhatsApp | `whatsapp:status` | 9:16 | 1080×1920 | Não conferido na fonte |
| Kwai | `kwai:video` | 9:16 | 1080×1920 | Não conferido na fonte |

## Um bruto, vários tipos
```
bruto ──► mestre vertical 9:16 (2K, 24 fps) ──► Instagram Reels · Instagram Stories · TikTok
      │                                     ──► Facebook Stories · Facebook Reels (1080) · YouTube Shorts (1080)
      ├─► mestre 4:5 ────────────────────────► Instagram Feed · Facebook Feed
      └─► mestre horizontal 16:9 ────────────► YouTube vídeo
```
- Pedidos só verticais: um mestre basta.
- Pedido com vertical e horizontal: dois mestres, porque cortar 16:9 de um 9:16 (ou o contrário) perde a maior parte da imagem.

## Zona livre de texto (vertical)
- Meta (Reels e Stories): deixar livre 14% em cima, 35% embaixo e 6% de cada lado. Em 1440×2560: cerca de 360 px em cima, 900 px embaixo e 86 px nas laterais.
- TikTok e YouTube: usar os modelos de zona segura que as próprias páginas oferecem para baixar.

## Orgânico ou anúncio
Se a saída for anúncio, anotar em `05-descricao/<plataforma>.md` e conferir os limites de anúncio em [paginas-oficiais.md](paginas-oficiais.md): duração, tamanho, e na Meta nada de música licenciada.

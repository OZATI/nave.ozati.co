# Render padrão NAVE: 24 fps e 2K

A regra: **um mestre em 2K a 24 fps, e cada plataforma recebe a sua versão a partir dele**. O 2K (1440 de largura no vertical, 2560 no horizontal) dá mais nitidez depois que a plataforma comprime o vídeo, e 24 fps é o ritmo de cinema.

## Por que esses números (das páginas oficiais, 12/12/2026)
| Plataforma | Aceita 24 fps? | Aceita 2K? | O que fazemos |
|---|---|---|---|
| Instagram Reels e Stories | Sim (23 a 60) | Sim: a Meta recomenda **1440×2560** nos anúncios | 1440×2560, 24 fps |
| Facebook Stories e Feed | Sim | Sim: 1440×2560 e 1440×1800 nos anúncios | 2K, 24 fps |
| Facebook Reels (Páginas) | Sim (24 a 60) | Recomenda 1080×1920 | 1080×1920, 24 fps |
| TikTok | Sim (23 a 60) | Sim (até 4096 px de lado) | 1440×2560, 24 fps |
| YouTube (vídeo longo) | Sim | Sim: 2560×1440 a 16 Mbps | 2560×1440, 24 fps |
| YouTube Shorts | Sim | **Não: envio máximo em 1080p** | 1080×1920, 24 fps |

Fontes e detalhes: [paginas-oficiais.md](paginas-oficiais.md).

## Ponto de atenção: o 24 fps depende da gravação
O YouTube pede para subir na mesma taxa em que o vídeo foi gravado. Celular grava quase sempre em 30 ou 60 fps (o vídeo de exemplo do cliente veio em 30 fps).
- **Gravado em 24 (ou 48):** render em 24 fps, sem perda.
- **Gravado em 30 ou 60:** converter para 24 descarta quadros e pode dar pequenos trancos em movimento rápido (pan, mão, texto correndo). O script avisa. Combinar com a pessoa no onboarding da edição: converter para 24 (padrão) ou manter a taxa da gravação.
- **Para gravações novas:** pedir ao cliente para gravar em 24 fps e 2K ou 4K, quando o celular permitir.

## Configuração do arquivo (vale para todas)
| Item | Valor | De onde vem |
|---|---|---|
| Contêiner | MP4, índice no começo (`+faststart`) | API do Instagram pede o índice no começo |
| Vídeo | H.264 High, 4:2:0, varredura progressiva, taxa de quadros fixa | Meta, YouTube, TikTok |
| Taxa de bits | 16 Mbps em 2K, 8 Mbps em 1080p (pico 20 / 12) | YouTube; abaixo do teto de 25 Mbps da API do Instagram |
| GOP (intervalo entre quadros-chave) | YouTube: meio segundo (12 quadros); demais: 2 s (48 quadros) | YouTube e API de Reels do Facebook |
| Áudio | AAC, 48 kHz, estéreo, 128 kbps | Meta |

## Como rodar
1. Exportar do editor um **mestre** em 2K, 24 fps, na proporção da maior parte das saídas (normalmente 9:16), para `04-videos-editados/` ou para uma pasta de trabalho.
2. Para cada saída pedida: `python3 scripts/projeto_video.py render --projeto <pasta> --saida instagram:reels --entrada <mestre> --executar`.
3. O script reenquadra pelo centro. Se o rosto ou o produto sai do quadro, reenquadrar no editor e exportar um mestre próprio para aquela proporção.

## Um vídeo, vários tipos
Um mestre 9:16 vira Instagram Reels, Instagram Stories, TikTok, Facebook Stories e YouTube Shorts. O que muda entre eles é só a resolução final (o Shorts sai em 1080p), a zona livre de texto e o texto da publicação. Para 16:9 (YouTube longo) e 4:5 (feed), o ideal é um segundo mestre reenquadrado. Matriz em [plataformas.md](plataformas.md).

# Onboarding da edição (a cada vídeo novo)

Diferente do onboarding do agente (uma vez por cliente). Aqui são as perguntas de cada vídeo, uma por vez. Se a pessoa já respondeu na mensagem, não pergunte de novo.

| # | Pergunta | Vai para |
|---|---|---|
| 1 | Qual o nome curto deste vídeo? (ex.: "depoimento Ana") | Nome da pasta |
| 2 | De qual cliente ou marca? | Pasta do cliente |
| 3 | Para quais plataformas e formatos? Mostrar só as que o cliente usa (do onboarding do agente) | `--saidas` e pastas em `04-videos-editados` |
| 4 | Tem roteiro, referência ou vídeo que gostou? | `02-referencias` |
| 5 | Prazo e quem aprova? | `projeto.json` (anotar) |
| 6 | Precisa de motion (vinheta, título animado, legenda animada)? | `03-motion` |
| 7 | É post orgânico ou anúncio? | `05-descricao` (limites diferentes, ver `paginas-oficiais.md`) |
| 8 | O bruto foi gravado em 30 ou 60 fps? Converter para o padrão 24 fps ou manter? | `projeto.json` → `render.fps` (`criar --fps`) |

## Como perguntar as saídas
Ofereça as plataformas do cliente como lista para marcar, com o formato de cada uma. A pessoa pode marcar vários: o mesmo vídeo sai para todos.

- Instagram: Reels, Stories, Feed
- TikTok: Vídeo
- YouTube: Vídeo (16:9), Shorts
- Facebook: Reels, Feed, Stories
- LinkedIn: Vídeo
- WhatsApp: Status
- Kwai: Vídeo

Confirme a lista final em uma linha antes de criar a pasta, por exemplo: "Vou preparar Instagram Reels e Stories e YouTube Shorts. Certo?"

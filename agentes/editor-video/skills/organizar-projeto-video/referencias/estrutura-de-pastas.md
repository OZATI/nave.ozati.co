# Estrutura de pastas da edição

## Três níveis
| Nível | Pasta | Exemplo | Quem cria |
|---|---|---|---|
| Espaço | Raiz combinada no onboarding do agente | `NAVE Edição/` no Google Drive, no OneDrive ou no computador | `espacos-na-nuvem` |
| Cliente | Uma por marca, com `_marca/` dentro | `NAVE Edição/Clinica Sorriso/` | Onboarding do agente |
| Vídeo | Uma por vídeo, dentro do mês | `.../2026-12/2026-12-12_depoimento-ana/` | `projeto_video.py criar` |

O nome da pasta do cliente pode ter espaço e acento, porque é como a pessoa reconhece. Da pasta do vídeo para dentro, tudo fica sem acento e sem espaço.

## Pasta do vídeo
| Pasta | O que guarda | O que não guarda |
|---|---|---|
| `01-arquivo-bruto/video` | Gravações originais, como chegaram | Cortes e cópias editadas |
| `01-arquivo-bruto/img` | Fotos, prints e imagens originais | Imagem já tratada para o vídeo (vai para `03-motion`) |
| `02-referencias` | Vídeos de inspiração, roteiro, briefing, áudio de referência | Material próprio do cliente (vai para o bruto) |
| `03-motion` | Vinhetas, títulos animados, lower thirds, projetos do HyperFrames, imagens tratadas | Vídeo final |
| `04-videos-editados/<plataforma>` | Exportações finais, uma pasta por plataforma pedida | Plataforma que não foi pedida |
| `05-descricao/<plataforma>.md` | Texto da publicação, hashtags, capa e enquadramento de cada formato | Roteiro (vai para `02-referencias`) |
| `projeto.json` | Respostas do onboarding: saídas pedidas e versão aprovada | Senha, token ou dado pessoal de paciente |

## Um bruto, várias saídas
O mesmo bruto alimenta todas as plataformas pedidas. Quando a pessoa pede mais uma saída depois:
1. Rodar `criar` de novo com a lista completa de saídas. O script só cria o que falta e não mexe no resto.
2. Atualizar `saidas` no `projeto.json` se a saída nova for de uma plataforma que já existe (ex.: Stories num vídeo que só tinha Reels).

## Nome dos arquivos editados
`AAAA-MM-DD_nome-do-video_plataforma-formato_vN.ext`

| Parte | Exemplo | Regra |
|---|---|---|
| Data e nome | `2026-12-12_depoimento-ana` | Igual ao nome da pasta do vídeo |
| Plataforma-formato | `instagram-reels`, `youtube-shorts`, `tiktok-video` | Um dos formatos de `plataformas.md` |
| Versão | `v1`, `v2`, `v3` | Sempre sobe; nunca reaproveitar número |

Exemplo de `04-videos-editados/` com Instagram e YouTube pedidos:
```
04-videos-editados/
  instagram/
    2026-12-12_depoimento-ana_instagram-reels_v1.mp4
    2026-12-12_depoimento-ana_instagram-reels_v2.mp4
    2026-12-12_depoimento-ana_instagram-stories_v1.mp4
  youtube/
    2026-12-12_depoimento-ana_youtube-shorts_v1.mp4
```

## Pasta `_marca/` do cliente
Criada uma vez no onboarding do agente: `logo/`, `fontes/`, `cores.md`, `vinhetas/`, `trilhas/` (só com licença). Todo vídeo do cliente usa daqui.

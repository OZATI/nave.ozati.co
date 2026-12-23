---
name: legendas-sincronizadas
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Faz a legenda palavra a palavra de um vídeo falado, cada palavra entrando no quadro exato em que é dita, com até 3 palavras por vez, cor de destaque na palavra que importa e posição dentro da faixa segura das redes. Gera .ass (com estilo), .srt (legenda nativa) e o vídeo com a legenda gravada. Use quando o vídeo tiver fala, quando pedirem "legenda estilo Reels", ao montar o estilo de legenda de um cliente ou ao fazer o efeito da palavra atrás da cabeça.
---

# Legendas sincronizadas

Esta skill põe a fala na tela, palavra por palavra, no tempo da voz. A palavra que guia é **sincronia**: uma legenda 3 quadros atrasada já parece errada, mesmo que ninguém saiba dizer por quê.

## Quando usar
- Todo vídeo com fala que vai para Reels, TikTok ou Shorts.
- Pedido de "legenda dinâmica", "legenda estilo Reels" ou "palavra por palavra".
- Montar ou ajustar o estilo de legenda de um cliente.
- Efeito da palavra grande atrás da cabeça (fluxo avançado em [palavra-atras-da-cabeca.md](referencias/palavra-atras-da-cabeca.md)).

**Quando não é esta skill:** criar a pasta e renderizar as saídas é da `organizar-projeto-video`; estudar a legenda de um vídeo de referência é da `padroes-referencia`.

## Regras
- Os tempos das palavras saem da voz (transcrição com tempo por palavra) e são conferidos contra o som, nunca chutados.
- A pessoa confere o texto transcrito antes de gravar: nomes de marca e termos técnicos são os que mais erram.
- No máximo 3 palavras por vez, quebrando em pausa ou pontuação.
- Duas fontes no máximo: uma limpa para quase tudo e uma forte só para a palavra que importa.
- Uma cor de destaque, usada só na palavra que a pessoa deve lembrar em cada frase.
- Legenda entre 15% e 65% da altura do quadro: embaixo ficam a descrição e os botões da rede.
- Sempre entregar também o `.srt`, para ligar a legenda nativa da plataforma (acessibilidade e busca).
- Ferramenta paga ou que sobe o vídeo para um serviço de fora (Higgsfield, Beeble e outros) só com ok de quem pediu; nunca vídeo de paciente ou cliente sem autorização.

## Passo a passo
1. **Transcrever com tempo.** Extrair o áudio (`ffmpeg -i bruto.mp4 -ar 16000 -ac 1 audio.wav`) e transcrever com tempo por palavra (faster-whisper, como em [ferramentas.md](referencias/ferramentas.md)). Salvar `palavras.json` em `03-motion/`.
   **Pronto quando:** existe o `palavras.json` com todas as palavras e seus tempos.
2. **Conferir o texto.** Mostrar a frase inteira para quem pediu, marcar palavras estranhas e corrigir mantendo o tempo da palavra trocada.
   **Pronto quando:** a pessoa aprovou o texto.
3. **Acertar o tempo.** Ouvir os pontos de dúvida e adiantar ou atrasar a palavra até cair no começo do som. A transcrição costuma marcar a palavra cerca de 0,1 s antes.
   **Pronto quando:** as palavras conferidas caem no quadro em que o som começa.
4. **Definir o estilo.** Escolher fonte, tamanho (% da largura), cor, cor de destaque, altura e as palavras de destaque. Usar o estilo salvo do cliente em `_marca/estilo-legenda.md` quando existir.
   **Pronto quando:** o estilo está escrito e as palavras de destaque estão escolhidas.
5. **Gerar e gravar.** Rodar `python3 scripts/legendas.py --palavras palavras.json --video mestre.mp4 --saida 03-motion/legenda --destaque "palavra" --queimar <saída>` e conferir um quadro com legenda.
   **Pronto quando:** existem `.ass`, `.srt` e o vídeo com legenda, e o script não avisou "fora da faixa".
6. **Revisar com som.** Assistir com som e anotar ajustes no tempo exato ("0:04 a palavra entra atrasada"). Corrigir só o que foi pedido e salvar como versão nova.
   **Pronto quando:** quem pediu aprovou a versão.
7. **Guardar o estilo.** Quando algo funcionou, escrever como regra em `_marca/estilo-legenda.md` do cliente.
   **Pronto quando:** o arquivo de estilo foi atualizado com o que foi aprovado.

## Entrega
```markdown
## Legenda: <vídeo>, <versão>
Estilo: <fonte> <tamanho>% · cor <hex> · destaque <hex> em: <palavras> · altura <x>%
Arquivos: 03-motion/legenda.ass · 03-motion/legenda.srt · <vídeo legendado>
Texto conferido por: <quem>, em <data>
**O que não conferi:** <ex.: não vi no celular; trechos com música alta>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [scripts/legendas.py](scripts/legendas.py) | No passo 5: gera `.ass` e `.srt` e grava no vídeo |
| [referencias/ferramentas.md](referencias/ferramentas.md) | No passo 1 e para conhecer as ferramentas de IA de edição |
| [referencias/palavra-atras-da-cabeca.md](referencias/palavra-atras-da-cabeca.md) | Para o efeito da palavra atrás da pessoa e o estilo próprio |
| [exemplos/palavras-exemplo.json](exemplos/palavras-exemplo.json) | Para ver o formato de entrada (tempos aproximados, de teste) |

## Fora do escopo
- Tradução da legenda para outro idioma (pede revisão humana).
- Dublagem e clonagem de voz.
- Contratar ou assinar ferramenta paga.

## Fontes
Consultadas em 12/12/2026.
- "How I edited my captions reel with AI", Shaan Johari (@viashaan), página pública no Notion: tempo pela onda sonora, até 3 palavras, 2 fontes, 1 cor de destaque, faixa de 15 a 65%, notas no quadro e estilo salvo em arquivo.
- [faster-whisper](https://github.com/SYSTRAN/faster-whisper) (MIT): transcrição com tempo por palavra.
- [FFmpeg, filtros ass e subtitles](https://ffmpeg.org/ffmpeg-filters.html#subtitles-1), que usam a [libass](https://github.com/libass/libass) (ISC).
- Faixa segura: [plataformas.md](../organizar-projeto-video/referencias/plataformas.md).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: script de legenda palavra a palavra (.ass, .srt e vídeo gravado), fluxo da palavra atrás da cabeça e mapa de ferramentas de IA |

---
name: padroes-referencia
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Destrincha um vídeo de referência (reel, TikTok, Shorts) em dados técnicos, cortes, zonas da tela, legenda, ritmo e final, e guarda o padrão num catálogo de formatos para reaproveitar em vídeos nossos, copiando a estrutura e nunca a arte. Use quando alguém mandar um link ou arquivo dizendo "quero um vídeo assim", ao montar o roteiro de edição a partir de uma referência ou ao escolher um formato do catálogo para um vídeo novo.
---

# Padrões de referência

Esta skill transforma um "quero um vídeo assim" em uma ficha clara do que fazer: quanto tempo dura cada parte, onde fica cada coisa na tela e como a legenda se comporta. A palavra que guia é **padrão**: copiamos a estrutura, que não tem dono, e criamos a nossa própria arte, texto e imagem.

## Quando usar
- Chegou um link ou arquivo de referência com "faz um assim".
- Montar o roteiro de edição de um vídeo a partir de uma referência.
- Escolher um formato pronto do catálogo para um vídeo novo.

**Quando não é esta skill:** criar a pasta do vídeo e renderizar é da `organizar-projeto-video`; subir e baixar da nuvem é da `espacos-na-nuvem`; avaliar o conteúdo do vídeo (o que ele ensina) é de quem pediu.

## Regras
- Copiar o padrão (tempo, posição, ritmo, tipo de legenda), nunca a filmagem, a música, a arte ou o texto de outra pessoa.
- Sempre anotar autor, perfil e link na ficha. A referência fica só na pasta `Referencias/` do projeto e não é publicada nem enviada ao cliente final.
- Baixar só conteúdo público, para estudo interno. Se a plataforma bloquear, usar a gravação de tela enviada pelo time, sem tentar contornar o bloqueio.
- Medir, não chutar: duração, fps, proporção e cortes saem do `ffprobe` e do script; o que for olho humano fica marcado como tal.
- Conferir se o texto da referência fica dentro da zona segura da plataforma (`plataformas.md` da `organizar-projeto-video`). Se não ficar, ajustar no nosso.
- Um formato só entra no catálogo depois de ser usado em um vídeo nosso ou aprovado por quem pediu.

## Passo a passo
1. **Guardar a referência.** Criar `Referencias/<autor>-<assunto>/` dentro do projeto do vídeo e anotar link, autor e data.
   **Pronto quando:** a pasta existe com o link e o crédito anotados.
2. **Decupar.** Rodar `python3 scripts/decupar_referencia.py --link URL --saida Referencias/<pasta>/ --ytdlp ~/.local/bin/yt-dlp`, ou `--entrada` com o arquivo. Em vídeo de pessoa falando com elemento sobreposto, usar `--limiar 0.12`.
   **Pronto quando:** existem `ficha.md`, `folha.jpg` e a pasta `cortes/`, e a duração e o fps foram impressos.
3. **Preencher a ficha.** Olhar a folha de quadros e os cortes, juntar ou separar planos que o script errou e preencher gancho, estrutura, zonas da tela (em % da altura), legenda, ritmo, transições, áudio e final. Roteiro em [como-decupar.md](referencias/como-decupar.md).
   **Pronto quando:** todos os campos de "Padrão" estão preenchidos ou marcados "não deu para ver".
4. **Traduzir para o nosso vídeo.** Escrever em "Como usar no nosso vídeo" o que se mantém (tempo, posição) e o que muda (marca, texto, imagem, idioma), já em 24 fps e no tamanho da plataforma.
   **Pronto quando:** há uma lista de planos nossos com tempo e conteúdo, pronta para a edição.
5. **Comparar com o catálogo.** Ver se o padrão já existe em [formatos-catalogados.md](referencias/formatos-catalogados.md). Se for novo, propor a entrada.
   **Pronto quando:** o padrão foi ligado a um formato do catálogo ou há uma entrada nova em rascunho.
6. **Entregar.** Mandar a ficha, a folha de quadros e a lista de planos para quem pediu.
   **Pronto quando:** a pessoa aprovou o plano ou pediu ajuste.

## Entrega
```markdown
## Referência: <autor>, <assunto>, <data>
Link: <url> | Crédito: <@perfil>
Técnico: <duração> s, <proporção>, <fps> fps, <tamanho>
Formato do catálogo: <nome> (ou "novo, proposto")

**Padrão em 1 frase:** <ex.: pessoa falando, título fixo em cima, mockup troca a cada 1 s, legenda palavra a palavra>
**Nossos planos:** <tabela de planos com tempo e conteúdo>
**O que muda no nosso:** <marca, idioma, texto, zona segura>
**O que não conferi:** <ex.: música original não identificada; áudio não transcrito>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [scripts/decupar_referencia.py](scripts/decupar_referencia.py) | No passo 2: baixa (opcional), mede, acha cortes e gera a folha de quadros e a ficha |
| [referencias/como-decupar.md](referencias/como-decupar.md) | No passo 3: o que olhar em cada campo e como medir a posição na tela |
| [referencias/formatos-catalogados.md](referencias/formatos-catalogados.md) | No passo 5: formatos já estudados, com tempos e zonas |
| [exemplos/reel-lista-hero.md](exemplos/reel-lista-hero.md) | Para ver uma ficha preenchida (reel real, analisado em 12/12/2026) |

## Fora do escopo
- Republicar, remixar ou baixar para uso comercial o vídeo de outra pessoa.
- Identificar e licenciar a música da referência.
- Transcrever o áudio (sem ferramenta de transcrição instalada; anotar a legenda que aparece na tela).
- Julgar se o conteúdo ensinado está certo (vai para o astronauta da área; hero de site, por exemplo, é do UX).

## Fontes
Consultadas em 12/12/2026.
- [yt-dlp](https://github.com/yt-dlp/yt-dlp) (Unlicense): download do link público.
- [Documentação do FFmpeg, filtros](https://ffmpeg.org/ffmpeg-filters.html): `select` com `scene`, `showinfo`, `tile` e `drawtext`.
- [ffprobe](https://ffmpeg.org/ffprobe.html): duração, tamanho e fps.
- Zona segura e formatos: [plataformas.md](../organizar-projeto-video/referencias/plataformas.md) e [paginas-oficiais.md](../organizar-projeto-video/referencias/paginas-oficiais.md).
- Primeiro formato do catálogo: reel de Ayda Dehghan (@aydadex), "5 popular hero section layouts", Instagram. 
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: script de decupagem, ficha de referência e catálogo com o formato "lista rápida com mockup sobreposto" |

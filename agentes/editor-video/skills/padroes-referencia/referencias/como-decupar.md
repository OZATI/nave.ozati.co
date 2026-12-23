# Como decupar um vídeo de referência

Decupar é separar o vídeo em partes e anotar o que acontece em cada uma. O script mede; esta folha diz o que olhar.

## 1. Os números (o script dá)
| Campo | Por que importa |
|---|---|
| Duração | Vídeo de lista rápida costuma ter menos de 15 s; tutorial, 30 a 90 s |
| Proporção e tamanho | Diz para qual plataforma foi feito (9:16 é Reels, TikTok e Shorts) |
| fps | Se veio em 30 e o nosso padrão é 24, o ritmo por item muda pouco, mas a sincronia com a fala precisa ser conferida |
| Cortes | Quantos planos e a média de segundos por plano: é o ritmo |

### Ajustar a sensibilidade dos cortes
- `--limiar 0.3` (padrão): pega troca de câmera e de cena.
- `--limiar 0.12` a `0.15`: pega também troca de elemento sobreposto (mockup, print, figura) quando a pessoa continua igual atrás.
- Corte falso: flash, movimento brusco ou piscada de luz. Junte esses planos na ficha.

## 2. As zonas da tela (olho humano, com régua)
Abra um quadro de `cortes/` num editor de imagem e meça a posição em **% da altura** (pixel ÷ altura total × 100). Anote 4 zonas:
- **Título fixo:** o texto que fica o vídeo todo (ex.: 4 a 9%).
- **Mídia:** print, mockup ou produto (ex.: 13 a 45%).
- **Rosto:** onde a pessoa fica (em geral no meio).
- **Legenda:** o texto falado (ex.: perto de 78%).

Compare com a zona segura da Meta (no 1440×2560, cerca de 14% em cima, 35% embaixo e 6% dos lados): título e legenda dentro das faixas de risco podem ficar escondidos pelo nome do perfil, pelos botões ou pela descrição. No nosso, mova-os para dentro.

## 3. A legenda
- Fonte: com ou sem serifa, peso, cor e contorno ou sombra.
- Como entra: palavra a palavra, frase inteira, com destaque de cor na palavra falada.
- Tamanho aproximado em % da largura.

## 4. Ritmo e montagem
- Segundos por item (numa lista) ou por ideia.
- Transição: corte seco, zoom, deslizar, revelação (por exemplo, rascunho em linhas que vira o design pronto).
- O que se mexe: só a mídia, só a pessoa ou os dois.

## 5. Gancho e final
- **Gancho (0 a 2 s):** o que faz parar de rolar. Pode ser título com promessa ("worth stealing"), pergunta ou imagem forte.
- **Final:** chamada para seguir, salvar, comentar ou clicar. Anotar a duração do final.

## 6. Áudio
Voz, música em alta, efeito sonoro ou nenhum som. Sem transcrição instalada, anote a legenda da tela; a música da referência nunca entra no nosso vídeo sem licença.

# Formatos catalogados

Padrões já estudados, prontos para reaproveitar. Cada um tem a origem com crédito, os tempos e as zonas da tela. Só a estrutura; a arte e o texto são sempre nossos.

## Como adicionar um formato
1. Decupe a referência com a skill (passos 1 a 4).
2. Use em um vídeo nosso ou peça aprovação.
3. Copie o modelo do fim desta página e preencha.

---

## F1. Lista rápida com mockup sobreposto
**Origem:** reel de Ayda Dehghan (@aydadex), "5 popular hero section layouts", Instagram. Analisado em 12/12/2026.
**Bom para:** dicas de design, ferramentas, "N jeitos de...", comparação rápida de exemplos visuais. Cabe bem para mostrar trabalhos do UX ou do Frontend.

| Medida | Na referência | No nosso padrão |
|---|---|---|
| Duração | 6,4 s | 6 a 12 s (1 a 2 s por item; 1 s só funciona se o item for muito visual) |
| Tamanho e fps | 1440×2560, 30 fps | 1440×2560, 24 fps (render padrão) |
| Itens | 5, cerca de 1 s cada | 3 a 7 |
| Final | cerca de 1,2 s, cartão "Follow" | 1,5 a 2 s, chamada nossa |

**Zonas da tela (% da altura):**
```text
 0% ┌──────────────────────┐
    │  [título fixo, pílula]│  4–9%   (cai na faixa de risco de 14% da Meta → no nosso, descer para ~15%)
13% │ ┌──────────────────┐ │
    │ │  mockup / print  │ │  13–45%  troca a cada item
45% │ └──────────────────┘ │
    │      rosto            │  45–70%
78% │   "Legenda falada"    │  ~78%    (dentro da faixa de risco de baixo, 65–100% → no nosso, subir para ~60%)
100%└──────────────────────┘
```

**Montagem:**
- Pessoa falando para a câmera do celular, ao ar livre, plano fixo.
- Título em pílula preta, fixo o vídeo inteiro: é o gancho ("5 ... worth stealing").
- Mockup com cantos arredondados por cima, trocado com corte seco a cada item.
- Revelação: em alguns itens aparece primeiro o rascunho em linhas (wireframe) e meio segundo depois o design pronto. Ensina a estrutura antes do visual.
- Legenda com serifa, branca, com a palavra falada destacada.
- Final: cartão de perfil com botão "Follow" no lugar do mockup.

**Para fazer o nosso:**
1. Gravar a pessoa falando, em 24 fps, com espaço livre em cima.
2. Preparar os mockups em 4:3 ou 16:10, com cerca de 85% da largura.
3. Para cada item: rascunho em linhas por 0,4 s e depois o pronto (opcional).
4. Título e legenda dentro da zona segura (ver acima).
5. Render com `projeto_video.py render` para Reels, TikTok e Shorts.

---

## F2. Treino guiado em tempo real
**Origem:** Heidi Barlow (@womenshealthwithheidi), reel DgRn33gxm3P ("Climb this Kegel ladder"), Instagram. Analisado em 12/12/2026.
**Bom para:** exercício para acompanhar junto (respiração, assoalho pélvico, alongamento, mobilidade), sempre por profissional de saúde.

| Medida | Na referência | No nosso padrão |
|---|---|---|
| Duração | 77,6 s | 45 a 90 s, o tempo real do exercício |
| Tamanho e fps | 1440×2560, 30 fps | 2160×3840 (ou 1080×1920), 24 fps |
| Cortes | 1 plano só (a câmera não corta) | 1 plano: quem assiste faz junto |
| Legenda | Uma palavra por vez, branca, em cerca de 55% da altura, contando em voz alta | Igual, com `legendas.py --max 1 --altura 55` |
| Título | "Climb this Kegel ladder" no começo | Nome do exercício em até 5 palavras |

**Montagem:**
- Selfie falando, luz de janela, fundo simples.
- A pessoa conta junto ("um, dois, três... segura"): a legenda vira o metrônomo.
- Na descrição: "estes vídeos são lembretes e não prescrição individual".

**Para fazer o nosso:**
1. Roteiro aprovado pelo agente Ciência (skill `conteudo-de-saude-para-redes`).
2. Gravar de uma vez, no tempo real do exercício.
3. Legenda de uma palavra, sem cortes, com o aviso na tela no fim e na descrição.

## F3. Explicativo animado com metáfora visual
**Origem:** Imani Brooks (@imanibrooks.health), reel Df5XeHtO4ac, Instagram. Analisado em 12/12/2026.
**Bom para:** explicar algo abstrato ou delicado sem mostrar pessoa (técnica, dosagem, ritmo, intensidade).

| Medida | Na referência | No nosso padrão |
|---|---|---|
| Duração | 73,6 s | 45 a 75 s |
| Tamanho e fps | 1080×1920, 60 fps | 2160×3840, 24 fps (30 se houver movimento rápido) |
| Cortes (limiar 0,3) | 4 planos longos; a animação muda dentro deles | Uma cena por passo da lista |
| Legenda | Palavra por palavra em cerca de 12% da altura, palavra-chave em caixa azul | Subir para 15% ou mais (faixa segura); caixa de destaque na cor da marca |
| Estrutura | Lista numerada ("First... Seventh, Finally"), fecha com "salve e siga" | Lista de 3 a 7 passos |

**Montagem:**
- Sem rosto: 3D escuro, desenhos de anatomia em linhas e, depois, objetos que viram metáfora: botão de volume para intensidade, metrônomo para ritmo, medidor para pressão, monitor de pulso para resposta do corpo.
- Uma metáfora por passo, e o número do passo sempre visível.
- Final com casal animado e chamada para salvar.
- Segundo reel da mesma autora (DgalBCXOwbF, 66 s): mesma fórmula em quarto ilustrado, com a anatomia rotulada como figura de livro ("Fig. 1") por cima da cena. Fecha com "comente RESET" mostrado num celular na tela.

**Cuidado:** o tema da referência é saúde sexual. A Meta aceita conteúdo educativo e de saúde, com restrições, mas remove atividade sexual explícita ou sugerida, inclusive feita por IA. Anúncio é mais rígido e não foi conferido. Tema sensível só com revisão do agente Ciência e ok do cliente.

**Para fazer o nosso:**
1. Roteiro em passos com fonte (agente Ciência).
2. Escolher uma metáfora de objeto por passo; animação 3D ou motion 2D.
3. Legenda com `legendas.py --destaque` nas palavras-chave, a 15% ou mais.

## F4. Palavra atrás da cabeça
**Origem:** Shaan Johari (@viashaan), "How I edited my captions reel with AI", página no Notion. Lida em 12/12/2026.
**Bom para:** gancho de vídeo falado; destacar um número ou o assunto.

| Medida | Na referência | No nosso padrão |
|---|---|---|
| Palavra grande | Anton em maiúsculas, branca, cerca de 85% da largura | Igual, ou a fonte forte da marca |
| Cobertura | Cabeça cobre cerca de 60% da altura das letras, no mínimo 15% delas | Igual |
| Entrada | De 80% a 100% em 6 quadros, passando uns 5% | Igual |
| Legenda pequena | Inter Bold, cerca de 7% da largura, até 3 palavras, entre 15% e 65% | `legendas.py` (padrão do script) |

**Montagem e passos:** ver [palavra-atras-da-cabeca.md](../../legendas-sincronizadas/referencias/palavra-atras-da-cabeca.md).

---

## Modelo para um formato novo
```markdown
## F<n>. <nome curto>
**Origem:** <autor (@perfil)>, <título>, <plataforma>. Analisado em <data>.
**Bom para:** <tipos de conteúdo>

| Medida | Na referência | No nosso padrão |
|---|---|---|

**Zonas da tela (% da altura):** <desenho ou lista>
**Montagem:** <lista>
**Para fazer o nosso:** <passos>
```

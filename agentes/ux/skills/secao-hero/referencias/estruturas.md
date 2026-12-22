# Estruturas de hero: catálogo

O hero é a primeira tela de uma página, o que a pessoa vê antes de rolar. A NN/g mediu que cerca de 57% do tempo de leitura fica nessa primeira tela e 74% nas duas primeiras ([Scrolling and Attention](https://www.nngroup.com/articles/scrolling-and-attention/)). Por isso a estrutura escolhida define a primeira impressão.

As 5 primeiras estruturas vêm do reel de Ayda Dehghan (@aydadex), "5 popular hero section layouts". As outras 6 completam o catálogo. Aqui se copia só o padrão de layout, nunca a arte de ninguém.

## Como ler cada ficha
- **Quando usar:** o tipo de produto e de mensagem que a estrutura serve.
- **Anatomia:** os blocos, na ordem de leitura.
- **Precisa ter:** o material que o cliente tem que entregar. Sem ele, a estrutura não funciona.
- **No celular:** como ela se reorganiza em uma coluna de 320 a 430 px.
- **Cuidado:** o erro mais comum.

---

## 1. Centralizado
- **Quando usar:** mensagem única e forte, marca conhecida ou produto fácil de explicar em uma frase. É o padrão mais seguro.
- **Anatomia:** selo opcional, título, subtítulo, 1 ou 2 botões e uma faixa de imagem ou prova embaixo (logos, nota, print).
- **Precisa ter:** um título que se sustenta sozinho.
- **No celular:** já é uma coluna; só reduz o tamanho do título e empilha os botões.
- **Cuidado:** fica genérico se o título for vago. Texto centralizado com mais de 3 linhas cansa; alinhe à esquerda o que for longo.

## 2. Tela dividida (split screen)
- **Quando usar:** quando texto e imagem têm o mesmo peso. Serve para produto com print, serviço com foto de pessoa ou SaaS.
- **Anatomia:** texto e botão de um lado (em geral à esquerda, onde começa a leitura), imagem ou demonstração do outro, em proporção 50/50 ou 60/40.
- **Precisa ter:** imagem que explica algo, não só enfeita.
- **No celular:** texto primeiro e imagem depois. Se a imagem vier antes, o botão cai para a segunda tela.
- **Cuidado:** imagem decorativa ocupando metade da tela é espaço perdido.

## 3. Imagem de ponta a ponta (full bleed)
- **Quando usar:** produto que se vende pela emoção ou estética: moda, beleza, turismo, comida, imóvel.
- **Anatomia:** foto ou vídeo ocupando toda a largura e o texto por cima, numa área calma da imagem, com camada escura ou desfoque atrás.
- **Precisa ter:** foto de qualidade com área "vazia" para o texto e versão recortada para o celular.
- **No celular:** use outra imagem ou outro recorte com `<picture>`. O centro de atenção muda de lugar.
- **Cuidado:** contraste. Texto sobre foto precisa de 4,5:1 em todo ponto onde há letra; use gradiente, camada ou desfoque ([NN/g: texto sobre imagem](https://www.nngroup.com/articles/text-over-images/)). Essa imagem costuma ser o LCP (maior elemento a carregar), então nada de `loading="lazy"`.

## 4. Tipografia em destaque (typography led)
- **Quando usar:** marca com voz forte, portfólio, editorial, lançamento. Também quando não há foto boa.
- **Anatomia:** uma palavra ou frase gigante como elemento visual, às vezes com a foto recortada passando por trás ou pela frente das letras; subtítulo pequeno e um botão.
- **Precisa ter:** fonte própria ou bem escolhida e uma frase curta (1 a 4 palavras no destaque).
- **No celular:** tamanho com `clamp()` para não quebrar a palavra no meio; teste em 320 px.
- **Cuidado:** a palavra gigante precisa existir como texto (`<h1>`), não só como imagem. Sem isso, o leitor de tela e o Google não leem.

## 5. Grade (grid ou bento)
- **Quando usar:** loja, produto com vários recursos ou várias categorias, painel. Mostra amplitude.
- **Anatomia:** título curto em cima ou num dos blocos, e blocos de tamanhos diferentes com produto, recurso ou número. Um bloco é o maior e manda na leitura.
- **Precisa ter:** de 3 a 6 itens bons, com imagem do mesmo estilo.
- **No celular:** vira uma coluna ou um carrossel de rolagem lateral, feito pela própria pessoa e nunca girando sozinho.
- **Cuidado:** sem um bloco dominante, tudo pesa igual e ninguém sabe por onde começar.

## 6. Demonstração do produto (print ou mockup)
- **Quando usar:** software, aplicativo ou painel, quando ver a tela convence mais que a frase.
- **Anatomia:** título e botão em cima e, embaixo ou ao lado, a tela do produto grande, em moldura de navegador ou celular, com dados de exemplo.
- **Precisa ter:** print atualizado com dados fictícios e legíveis.
- **No celular:** recorte só a parte que importa da tela; o print inteiro vira miniatura ilegível.
- **Cuidado:** dado real de cliente no print. Marcar sempre "dados fictícios".

## 7. Vídeo de fundo
- **Quando usar:** experiência, lugar ou movimento que a foto não mostra (evento, academia, viagem).
- **Anatomia:** vídeo curto em loop, sem som, com camada escura e texto por cima; botão de pausar visível.
- **Precisa ter:** vídeo de 6 a 15 s, leve (até uns 2 a 3 MB é prática comum, não número oficial), com quadro de capa (`poster`).
- **No celular:** a capa estática basta; o vídeo pode nem carregar.
- **Cuidado:** movimento por mais de 5 s precisa de pausa (WCAG 2.2.2) e deve parar com `prefers-reduced-motion`. Use `autoplay muted loop playsinline`.

## 8. Formulário no hero (captura)
- **Quando usar:** a conversão é preencher algo curto: e-mail, CEP, cotação, busca. Página de anúncio.
- **Anatomia:** título com a promessa, 1 a 3 campos e botão. Prova ao lado (nota, número de clientes, selo).
- **Precisa ter:** promessa clara do que a pessoa recebe e o que acontece depois.
- **No celular:** o formulário aparece na primeira tela, antes de imagem.
- **Cuidado:** cada campo a mais reduz o envio. Rótulo visível, não só o texto de exemplo dentro do campo.

## 9. Busca primeiro (utilitário)
- **Quando usar:** quem chega já sabe o que quer: imóvel, passagem, vaga, catálogo grande.
- **Anatomia:** título curto e caixa de busca grande com filtros básicos; atalhos populares embaixo.
- **Precisa ter:** uma busca que funciona bem.
- **No celular:** a busca ocupa a largura toda; os filtros vão para um botão.
- **Cuidado:** não é página de marca. Se a pessoa ainda não conhece o serviço, falta explicar o que é.

## 10. Assimétrico ou colagem
- **Quando usar:** marca criativa, agência, evento, público jovem.
- **Anatomia:** imagens e texto sobrepostos fora da grade, em ângulos ou camadas, com ritmo visual.
- **Precisa ter:** direção de arte; sem ela vira bagunça.
- **No celular:** simplifique para 1 imagem e o texto; a colagem raramente cabe.
- **Cuidado:** ordem de leitura. A ordem no HTML tem que ser a ordem lógica, mesmo que o visual embaralhe.

## 11. Carrossel (evitar)
- **Quando usar:** quase nunca no hero.
- **Por quê:** as pessoas rolam e passam pelos slides, e o que fica além do primeiro quase não é visto. Carrossel que gira sozinho tira o conteúdo antes da leitura e atrapalha quem tem dificuldade motora ([NN/g: avanço automático](https://www.nngroup.com/articles/auto-forwarding/); [NN/g: carrosséis](https://www.nngroup.com/articles/designing-effective-carousels/)).
- **Se o cliente insistir:** no máximo 5 slides, sem girar sozinho, setas e marcadores visíveis, e a mensagem mais importante no primeiro.

---

## Tabela rápida de escolha
| O cliente tem... | E quer... | Comece por |
|---|---|---|
| Uma frase forte | Clareza | 1. Centralizado |
| Produto de software | Mostrar que funciona | 6. Demonstração ou 2. Tela dividida |
| Foto de impacto | Desejo, emoção | 3. Imagem de ponta a ponta |
| Marca com voz, pouca foto | Ser lembrado | 4. Tipografia em destaque |
| Muitos produtos ou recursos | Mostrar variedade | 5. Grade |
| Experiência ou lugar | Sensação | 7. Vídeo de fundo |
| Anúncio pago | Contato rápido | 8. Formulário no hero |
| Catálogo grande | Achar rápido | 9. Busca primeiro |

## Fundo falso: o hero não pode parecer o fim
Hero de 100% da altura, sem nada aparecendo embaixo, pode dar a impressão de que a página acabou ([NN/g: ilusão de completude](https://www.nngroup.com/articles/illusion-of-completeness/)). Deixe um pedaço da seção seguinte visível. Uma altura de 80 a 90% da tela costuma resolver; é prática comum, não número oficial.

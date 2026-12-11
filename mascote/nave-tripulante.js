// <nave-tripulante tipo="astronauta|alien|robo|polvo|gato|nuvem|planeta|gota|estrela|urso|coelho|gema"estado="parado|ouvindo|pensando|falando|feliz" size="96" [capacete]>
// Mascote da NAVE em SVG + CSS, sem dependências.
// Todo tripulante é astronauta: os formatos novos já vêm de capacete; alien e robo ganham capacete com o
// atributo capacete (sem ele ficam como eram, para não mudar onde já aparecem).
// Cor: a variável CSS --trip-cor (e --trip-escuro para o tom do fundo) vence a cor padrão do formato.
// Ex.: style="--trip-cor: var(--setor-vendas)". Sem a variável, cada formato usa a cor abaixo.
// No tema claro, a borda do capacete e a gola escurecem um pouco (light-dark) para não sumir no branco.

const CORES = {
  astronauta: ['#6d7cff', '#3f46c9'],
  alien: ['#3fe0a0', '#128a68'],
  robo: ['#ffb23e', '#d96a12'],
  polvo: ['#ff6fb5', '#b8307a'],
  gato: ['#ff7a59', '#b8432a'],
  nuvem: ['#4cc9f0', '#1f7fa8'],
  planeta: ['#b26bff', '#6a2fc0'],
  gota: ['#2fd4c8', '#13867f'],
  estrela: ['#ffd84d', '#b8860b'],
  urso: ['#d9a066', '#8a5a2b'],
  coelho: ['#a6e05a', '#5b8f1f'],
  gema: ['#ff5d73', '#b3263c'],
}

const CORPO = {
  astronauta: 'M100 46c34 0 56 23 56 56v26c0 28-22 42-56 42s-56-14-56-42v-26c0-33 22-56 56-56z',
  alien: 'M100 42c42 0 68 24 66 58-2 38-34 74-66 74s-64-36-66-74c-2-34 24-58 66-58z',
  robo: 'M70 50h60c22 0 34 12 34 34v52c0 22-12 34-34 34H70c-22 0-34-12-34-34V84c0-22 12-34 34-34z',
  polvo: 'M100 44c33 0 54 24 54 56v40a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0V100c0-32 21-56 54-56z',
  gato: 'M62 74L58 40l30 16c4-1 8-2 12-2s8 1 12 2l30-16-4 34c10 10 16 23 16 38v12c0 28-24 42-54 42s-54-14-54-42v-12c0-15 6-28 16-38z',
  nuvem: 'M66 152c-17 0-29-12-29-28 0-14 10-25 24-27 2-26 19-44 42-44 20 0 35 12 41 29 16 2 28 16 28 32 0 21-16 38-37 38z',
  planeta: 'M100 50c30 0 52 24 52 54s-22 54-52 54-52-24-52-54 22-54 52-54z',
  gota: 'M100 36c20 28 56 52 56 88 0 30-25 48-56 48s-56-18-56-48c0-36 36-60 56-88z',
  estrela: 'M108 50L118 62Q126 72 138 77L153 82Q165 87 158 98L149 111Q142 122 141 135L141 150Q140 163 127 160L113 155Q100 152 87 155L73 160Q60 163 59 150L59 135Q58 122 51 111L42 98Q35 87 47 82L62 77Q74 72 82 62L92 50Q100 40 108 50z',
  // Urso e coelho: as orelhas são subcaminhos no mesmo sentido do corpo, então somam (pelúcia contínua).
  urso: 'M100 58c32 0 54 22 54 52v12c0 28-24 44-54 44s-54-16-54-44v-12c0-30 22-52 54-52zM48 62a16 16 0 1 1 32 0a16 16 0 1 1-32 0zM120 62a16 16 0 1 1 32 0a16 16 0 1 1-32 0z',
  coelho: 'M100 72c30 0 52 20 52 48v6c0 28-22 44-52 44s-52-16-52-44v-6c0-28 22-48 52-48zM69 54a11 25 0 1 1 22 0a11 25 0 1 1-22 0zM109 54a11 25 0 1 1 22 0a11 25 0 1 1-22 0z',
  gema: 'M82 50L118 50Q132 50 139 62L157 96Q164 108 157 120L139 154Q132 166 118 166L82 166Q68 166 61 154L43 120Q36 108 43 96L61 62Q68 50 82 50z',
}

// Formatos que já nascem de capacete (alien e robo só com o atributo capacete).
const SEMPRE_CAPACETE = new Set(['astronauta', 'polvo', 'gato', 'nuvem', 'planeta', 'gota', 'estrela', 'urso', 'coelho', 'gema'])

// Peças que mudam por formato. `claro` pode ser uma cor (#hex) ou var(...): o canvas da v2
// (pagina/marca/tripulacao-sprites.js) usa esta mesma função com cores fixas.
function partes(tipo, claro, comCapacete) {
  // De capacete, as antenas encolhem para caber dentro do vidro.
  const antena = tipo === 'alien'
    ? (comCapacete
      ? `<g class="antena"><path d="M82 56C78 46 72 44 68 43M118 56c4-10 10-12 14-13" style="stroke:${claro}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="66" cy="43" r="7" fill="#eafff5"/><circle cx="134" cy="43" r="7" fill="#eafff5"/></g>`
      : `<g class="antena"><path d="M78 52C70 30 58 28 52 24M122 52c8-22 20-24 26-28" style="stroke:${claro}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="50" cy="23" r="9" fill="#eafff5"/><circle cx="150" cy="23" r="9" fill="#eafff5"/></g>`)
    : tipo === 'robo'
      ? (comCapacete
        ? `<g class="antena"><path d="M100 52V40" style="stroke:${claro}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="36" r="8" fill="#fff4de"/></g>`
        : `<g class="antena"><path d="M100 52V28" style="stroke:${claro}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="24" r="10" fill="#fff4de"/></g>`)
      : ''
  // Planeta: o anel passa atrás (metade de cima) e na frente (metade de baixo) do corpo.
  const anelAtras = tipo === 'planeta' ? `<path d="M36 142c14-16 114-16 128 0" style="stroke:${claro}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>` : ''
  const anelFrente = tipo === 'planeta' ? `<path d="M36 142c14 14 114 14 128 0" stroke="#f4f1e8" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>` : ''
  // Gato: o rosado de dentro das orelhas.
  const orelhas = tipo === 'gato' ? `<path d="M66 66l-2-16 14 8zM134 66l2-16-14 8z" fill="#ffd9cc" opacity=".8"/>`
    : tipo === 'urso' ? `<circle cx="64" cy="62" r="8" fill="#ffe1c2" opacity=".75"/><circle cx="136" cy="62" r="8" fill="#ffe1c2" opacity=".75"/>`
    : tipo === 'coelho' ? `<ellipse cx="80" cy="54" rx="5" ry="15" fill="#f3ffe0" opacity=".75"/><ellipse cx="120" cy="54" rx="5" ry="15" fill="#f3ffe0" opacity=".75"/>`
    : tipo === 'gema' ? `<path d="M82 62h36l12 22H70z" fill="#fff" opacity=".18"/>` : ''
  return { antena, anelAtras, anelFrente, orelhas }
}

let sequencia = 0

// com SVG, filtro de pelúcia e animações. Para não pesar na primeira vista:
// - uma folha de estilo só, compartilhada por todos (adoptedStyleSheets); o tamanho vai na variável --trip-tam;
// - a caixa já nasce com o tamanho certo (a página não pula), mas o desenho só entra perto da tela ou, para os
//   outros, aos poucos quando o navegador fica livre (leitores de tela acham todos);
// - fora da tela (atributo fora), as animações pausam.

// era refeito a cada quadro, em cada tripulante, porque o corpo flutua sem parar. Agora ele é desenhado uma vez só
// por formato, cor e tamanho, vira uma imagem pequena (PNG na memória) e todos os iguais usam a mesma.
// O desenho é o mesmo filtro, com a mesma semente: não muda o visual. Enquanto a imagem não fica pronta, ou se o
// navegador não deixar fazê-la, o corpo continua com o filtro ao vivo, como antes.
const PELUCIA = new Map()  // chave -> Promise<url|null>
const PRONTA = new Map()   // chave -> url (já pronta, entra direto no primeiro desenho)
const TEM_CANVAS = typeof HTMLCanvasElement !== 'undefined' && 'toBlob' in HTMLCanvasElement.prototype
const MARGEM = 20          // a pelúcia passa um pouco do corpo: a imagem cobre de -20 a 220
function defsCorpo(id, claro, escuro) {
  return `<radialGradient id="${id}c" cx=".38" cy=".28" r=".85"><stop offset="0" style="stop-color:${claro}"/><stop offset="1" style="stop-color:${escuro}"/></radialGradient>
    <filter id="${id}p" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 .9 0 -.32" result="g"/>
      <feComposite in="g" in2="d" operator="in" result="brilho"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="brilho"/></feMerge>
    </filter>`
}
function pelucia(tipo, claro, escuro, px) {
  const chave = `${tipo}|${claro}|${escuro}|${px}`
  if (!PELUCIA.has(chave)) {
    PELUCIA.set(chave, (async () => {
      const lado = 200 + MARGEM * 2
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="${-MARGEM} ${-MARGEM} ${lado} ${lado}"><defs>${defsCorpo('r', claro, escuro)}</defs><path d="${CORPO[tipo]}" fill="url(#rc)" filter="url(#rp)"/></svg>`
      const img = new Image(px, px)
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
      await img.decode()
      const tela = document.createElement('canvas')
      tela.width = tela.height = px
      tela.getContext('2d').drawImage(img, 0, 0, px, px)
      const blob = await new Promise((ok) => tela.toBlob(ok, 'image/png'))
      if (!blob) return null
      const url = URL.createObjectURL(blob)
      PRONTA.set(chave, url)
      return url
    })().catch(() => null))
  }
  return { chave, promessa: PELUCIA.get(chave) }
}
// Cor final do tripulante (a variável já vem resolvida pelo navegador). Se depender do tema, fica com o filtro ao vivo.
function corDe(estilo, nome, padrao) {
  const v = estilo.getPropertyValue(nome).trim()
  if (!v) return padrao
  return /var\(|light-dark|currentcolor|inherit/i.test(v) ? null : v
}

const ESTILO = `
  :host { display:inline-block; width:var(--trip-tam, 96px); height:var(--trip-tam, 96px); }
  svg { width:100%; height:100%; overflow:visible; }
  .tudo { animation: flutuar 4s ease-in-out infinite; transform-origin:100px 170px; }
  .olhar { animation: olhar 7s ease-in-out infinite; }
  .olho { animation: piscar 4.5s infinite; transform-box:fill-box; transform-origin:center; }
  .antena { animation: balancar 3s ease-in-out infinite; transform-origin:100px 60px; }
  .pontos, .boca, .sorriso { display:none; }
  .luz { animation: luz 2s ease-in-out infinite; }

  :host([estado=ouvindo]) .tudo { animation: ouvir 1.6s ease-in-out infinite; }
  :host([estado=ouvindo]) .olho { transform: scale(1.15); }
  :host([estado=pensando]) .olhar { animation: pensar 1.8s ease-in-out infinite; }
  :host([estado=pensando]) .pontos { display:block; }
  .pontos circle { animation: ponto 1.2s ease-in-out infinite; }
  .pontos circle:nth-child(2) { animation-delay:.2s; } .pontos circle:nth-child(3) { animation-delay:.4s; }
  :host([estado=falando]) .boca { display:block; animation: falar .32s ease-in-out infinite alternate; transform-origin:100px 134px; }
  :host([estado=falando]) .tudo { animation: flutuar 1.4s ease-in-out infinite; }
  :host([estado=feliz]) .olho { display:none; }
  :host([estado=feliz]) .sorriso { display:block; }
  :host([estado=feliz]) .tudo { animation: pular .8s cubic-bezier(.3,.7,.4,1) infinite; }

  @keyframes flutuar { 50% { transform: translateY(-6px) scale(1.015,.99); } }
  @keyframes olhar { 0%,35%,100% { transform:translate(0,0) } 40%,55% { transform:translate(9px,-2px) } 62%,75% { transform:translate(-8px,2px) } 80% { transform:translate(0,0) } }
  @keyframes piscar { 0%,92%,100% { scale:1 1 } 95% { scale:1 .1 } }
  @keyframes balancar { 0%,100% { transform:rotate(-4deg) } 50% { transform:rotate(4deg) } }
  @keyframes ouvir { 0%,100% { transform:rotate(-4deg) } 50% { transform:rotate(4deg) } }
  @keyframes pensar { 0%,100% { transform:translate(-9px,-9px) } 50% { transform:translate(9px,-9px) } }
  @keyframes ponto { 0%,100% { opacity:.25; translate:0 0 } 50% { opacity:1; translate:0 -6px } }
  @keyframes falar { from { transform:scaleY(.25) } to { transform:scaleY(1.2) } }
  @keyframes pular { 40% { transform:translateY(-18px) scale(.96,1.06) } 80% { transform:translateY(0) scale(1.07,.93) } }
  @keyframes luz { 50% { opacity:.3 } }
  @media (prefers-reduced-motion: reduce) { * { animation:none !important; } }
  /* Quem está atrás na pilha da janela (nave.css põe --trip-pausa: paused) fica parado: aparece a 45%, quase não se vê. */
  :host * { animation-play-state: var(--trip-pausa, running) !important; }
  :host([fora]) * { animation-play-state: paused !important; }
`
const FOLHA = (() => {
  try { const f = new CSSStyleSheet(); f.replaceSync(ESTILO); return 'adoptedStyleSheets' in Document.prototype ? f : null } catch { return null }
})()
const PERTO = '300px'  // começa a desenhar e a animar a essa distância da tela
const POR_VEZ = 6      // desenhos por folga do navegador
const fila = new Set()
let agendado = false
function desenharNaFolga() {
  if (agendado || !fila.size) return
  agendado = true
  const passo = (prazo) => {
    agendado = false
    let n = 0
    for (const t of fila) {
      if (n++ >= POR_VEZ || (prazo?.timeRemaining && prazo.timeRemaining() < 4)) break
      t.desenhar()
    }
    desenharNaFolga()
  }
  window.requestIdleCallback ? requestIdleCallback(passo, { timeout: 4000 }) : setTimeout(passo, 120)
}
// Perto da tela: desenha logo, mas em lotes pequenos (desempenho, 10/12). Antes desenhava todos de uma vez no
// aviso do observador: no topo da Home são ~80 bonecos (a pilha de janelas tem cópias) e isso dava uma tarefa de
// ~0,7 s no celular. Agora cada lote lê as cores de todos primeiro (um cálculo de estilo só) e depois escreve,
// parando em 8 ms; o resto vai para a próxima tarefa (nenhuma tarefa longa).
const URGENTE = new Set()
const LOTE = 6
let urgenteAgendado = false
function desenharUrgentes() {
  if (urgenteAgendado || !URGENTE.size) return
  urgenteAgendado = true
  setTimeout(() => {
    urgenteAgendado = false
    const inicio = performance.now()
    const lote = []
    for (const t of URGENTE) { if (lote.length >= LOTE) break; URGENTE.delete(t); if (!t.desenhado && t.isConnected) lote.push(t) }
    const cores = lote.map((t) => t.lerCores())
    lote.forEach((t, i) => {
      if (t.desenhado) return
      if (i && performance.now() - inicio > 8) URGENTE.add(t) // passou de 8 ms: o resto fica para a próxima tarefa
      else t.desenhar(cores[i])
    })
    desenharUrgentes()
  }, 0)
}
const vigia = 'IntersectionObserver' in window
  ? new IntersectionObserver((itens) => itens.forEach(({ target: t, isIntersecting: perto }) => {
      t.toggleAttribute('fora', !perto)
      // as telas de trás da pilha (cópias inertes, a 45%) ficam para a folga do navegador
      if (perto && !t.desenhado && !t.closest('[inert]')) { URGENTE.add(t); desenharUrgentes() }
    }), { rootMargin: PERTO })
  : null

class NaveTripulante extends HTMLElement {
  static observedAttributes = ['tipo', 'size', 'capacete']
  // Para quem desenha os mesmos tripulantes fora do componente (canvas da v2).
  static FORMATOS = { CORES, CORPO, SEMPRE_CAPACETE, partes }
  // Desenha logo (em lotes) os bonecos ainda vazios dentro de `raiz`: a pilha de janelas chama antes de trazer
  // uma cópia de trás para a frente, porque cópias inertes esperam a folga do navegador.
  static desenharJa(raiz) {
    for (const t of raiz?.querySelectorAll?.('nave-tripulante') ?? []) if (!t.desenhado) URGENTE.add(t)
    desenharUrgentes()
  }

  connectedCallback() {
    const raiz = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    if (FOLHA) raiz.adoptedStyleSheets = [FOLHA]
    this.medir()
    if (!FOLHA || !vigia) this.desenhar() // navegador antigo: sem folha, a caixa só tem tamanho com o desenho
    vigia?.observe(this)
    if (!this.desenhado) { fila.add(this); desenharNaFolga() }
  }
  disconnectedCallback() { vigia?.unobserve(this); fila.delete(this); URGENTE.delete(this) }
  attributeChangedCallback() { this.medir(); if (this.desenhado) this.desenhar() }
  medir() { this.style.setProperty('--trip-tam', `${Number(this.getAttribute('size')) || 96}px`) }

  // Cor final (a variável já vem resolvida pelo navegador); lida antes de escrever, para não recalcular a cada boneco
  lerCores() {
    const tipo = Object.hasOwn(CORES, this.getAttribute('tipo')) ? this.getAttribute('tipo') : 'astronauta'
    const estilo = getComputedStyle(this)
    return [corDe(estilo, '--trip-cor', CORES[tipo][0]), corDe(estilo, '--trip-escuro', CORES[tipo][1])]
  }

  desenhar(cores) {
    fila.delete(this)
    URGENTE.delete(this)
    this.desenhado = true
    const raiz = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    const tipo = Object.hasOwn(CORES, this.getAttribute('tipo')) ? this.getAttribute('tipo') : 'astronauta'
    const [claroPadrao, escuroPadrao] = CORES[tipo]
    const claro = `var(--trip-cor, ${claroPadrao})`
    const escuro = `var(--trip-escuro, ${escuroPadrao})`
    const comCapacete = SEMPRE_CAPACETE.has(tipo) || this.hasAttribute('capacete')
    const id = `t${++sequencia}`
    // Pelúcia pronta: mesma imagem para todos do mesmo formato, cor e tamanho (ver PELUCIA acima).
    const [corClara, corEscura] = cores || this.lerCores()
    const tam = Number(this.getAttribute('size')) || 96
    const px = Math.min(768, Math.ceil(tam * (window.devicePixelRatio || 1) * 1.2 / 16) * 16)
    const pronta = corClara && corEscura && TEM_CANVAS
      ? pelucia(tipo, corClara, corEscura, px) : null
    this.chave = pronta?.chave
    const url = pronta && PRONTA.get(pronta.chave)
    const lado = 200 + MARGEM * 2
    const corpoImagem = (u) => `<image class="corpo" href="${u}" x="${-MARGEM}" y="${-MARGEM}" width="${lado}" height="${lado}"/>`
    const { antena, anelAtras, anelFrente, orelhas } = partes(tipo, claro, comCapacete)
    const capacete = comCapacete
      ? `<circle cx="100" cy="100" r="78" fill="url(#${id}v)" stroke="#e9ecff" style="stroke:light-dark(#b4b9d4,#e9ecff)" stroke-opacity=".75" stroke-width="3"/>
         <path d="M45 72c10-22 28-34 48-37" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/>
         <path d="M52 164c14 12 30 17 48 17s34-5 48-17" stroke="#f4f1e8" style="stroke:light-dark(#d6d8e4,#f4f1e8)" stroke-width="13" stroke-linecap="round" fill="none"/>
         <circle class="luz" cx="100" cy="181" r="5" fill="#10b981"/>`
      : ''

    raiz.innerHTML = `${FOLHA ? '' : `<style>${ESTILO}</style>`}
<svg viewBox="0 0 200 200" role="img" aria-label="Tripulante da NAVE">
  <defs>
    <radialGradient id="${id}v" cx=".5" cy=".45" r=".52"><stop offset=".7" stop-color="#bcd4ff" stop-opacity="0"/><stop offset="1" stop-color="#bcd4ff" stop-opacity=".28"/></radialGradient>
    ${url ? '' : defsCorpo(id, claro, escuro)}
  </defs>
  <g class="tudo">
    ${antena}
    ${anelAtras}
    ${url ? corpoImagem(url) : `<path class="corpo" d="${CORPO[tipo]}" fill="url(#${id}c)" filter="url(#${id}p)"/>`}
    ${orelhas}
    <g class="olhar" fill="#f4f1e8">
      <rect class="olho" x="73" y="88" width="17" height="31" rx="8.5"/>
      <rect class="olho" x="110" y="88" width="17" height="31" rx="8.5"/>
      <path class="sorriso" d="M70 106q11-17 22 0M108 106q11-17 22 0" stroke="#f4f1e8" stroke-width="9" fill="none" stroke-linecap="round"/>
    </g>
    <ellipse class="boca" cx="100" cy="134" rx="11" ry="8" fill="#1b1630"/>
    ${anelFrente}
    ${capacete}
  </g>
  <g class="pontos" fill="#f4f1e8"><circle cx="156" cy="30" r="6"/><circle cx="174" cy="20" r="6"/><circle cx="192" cy="12" r="6"/></g>
</svg>`
    // Primeira vez deste formato/cor/tamanho: troca o filtro ao vivo pela imagem quando ela ficar pronta.
    if (pronta && !url) {
      pronta.promessa.then((u) => {
        if (!u || this.chave !== pronta.chave) return
        const corpo = raiz.querySelector('path.corpo')
        if (!corpo) return
        const img = document.createElementNS('http://www.w3.org/2000/svg', 'image')
        for (const [k, v] of Object.entries({ class: 'corpo', href: u, x: -MARGEM, y: -MARGEM, width: lado, height: lado })) img.setAttribute(k, v)
        corpo.replaceWith(img)
        raiz.querySelector(`#${id}p`)?.remove()
        raiz.querySelector(`#${id}c`)?.remove()
      })
    }
  }
}

customElements.define('nave-tripulante', NaveTripulante)

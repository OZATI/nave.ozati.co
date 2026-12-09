// Constelação da tripulação: o "mapa de agentes" do openbot.run, na versão da NAVE.
// No começo da seção aparecem a nave (ícone) e um astronauta por setor, com balões.
// Ao rolar, a câmera se afasta e a tripulação vira uma constelação ligada por linhas pontilhadas,
// com mensagens (pontos de luz) passando de um astronauta para outro.
// Sem JavaScript fica só o título e o texto. Com "reduzir movimento" fica um quadro parado.
import { criarSprites, EXPRESSOES, TRIPULACAO } from './tripulacao-sprites.js?v=2'

const palco = document.querySelector('[data-constelacao]')
if (palco) iniciar(palco)

function rng(semente) {
  return () => {
    semente |= 0; semente = (semente + 0x6d2b79f5) | 0
    let t = Math.imul(semente ^ (semente >>> 15), 1 | semente)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const suave = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const limitar = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

// Balões e nomes: exemplos ilustrativos, como o chat da seção do rádio.
// Posição em unidades do mapa: "pc" no computador, "cel" no celular (tela estreita, outro arranjo).
const LIDERES = [
  { setor: 0, pc: [-210, 0], cel: [-185, -150], nome: 'Atendimento', fala: 'Rascunho pronto. Posso enviar?' },
  { setor: 1, pc: [171, -87], cel: [185, -150], nome: 'Marketing', fala: 'Post pronto para o seu ok.' },
  { setor: 2, pc: [171, 87], cel: [0, 230], nome: 'Operações', fala: '3 pedidos aguardam conferência.' },
]

function montarMapa(celular) {
  const r = rng(20261208)
  const nos = [{ x: 0, y: 0, r: 34, centro: true, dist: 0 }]
  const angs = LIDERES.map((l) => { const [x, y] = celular ? l.cel : l.pc; return Math.atan2(y, x) })
  LIDERES.forEach((l, i) => { const [x, y] = celular ? l.cel : l.pc; nos.push({ x, y, r: 30, setor: l.setor, exp: 'normal', lider: i, dist: 0 }) })
  const total = celular ? 110 : 190
  const raio = celular ? 1150 : 1650
  let tentativas = 0
  while (nos.length < total + 4 && tentativas++ < 20000) {
    const a = r() * Math.PI * 2
    const d = 150 + Math.pow(r(), 0.8) * raio
    const x = Math.cos(a) * d, y = Math.sin(a) * d * 0.72
    if (nos.some((n) => Math.hypot(n.x - x, n.y - y) < (celular ? 82 : 74))) continue
    // O setor sai do líder mais próximo em ângulo: a tripulação forma três aglomerados de cor.
    let setor = 0, melhor = 9
    LIDERES.forEach((l, i) => { const dif = Math.abs(Math.atan2(Math.sin(a - angs[i]), Math.cos(a - angs[i]))); if (dif < melhor) { melhor = dif; setor = l.setor } })
    // Um terço da tripulação vem dos outros setores (8 cores e formatos), para não ficar só nos 3 dos líderes.
    if (r() < 0.34) setor = Math.floor(r() * TRIPULACAO.length)
    const grande = r() < 0.1
    nos.push({ x, y, r: grande ? 22 + r() * 6 : 10 + r() * 9, setor, exp: EXPRESSOES[Math.floor(r() * EXPRESSOES.length)], dist: Math.hypot(x, y), fase: r() * 6.28 })
  }
  // Ligações: cada astronauta se liga ao vizinho mais próximo que está mais perto da nave (uma árvore),
  // e às vezes a um segundo vizinho, para a rede ter ciclos como a do openbot.run.
  const ordem = nos.slice(4).sort((a, b) => a.dist - b.dist)
  const ligados = nos.slice(0, 4)
  const links = LIDERES.map((_, i) => [0, i + 1])
  for (const n of ordem) {
    const perto = ligados.filter((m) => !m.centro || n.dist < 330).map((m) => [m, Math.hypot(m.x - n.x, m.y - n.y)]).sort((a, b) => a[1] - b[1])
    links.push([nos.indexOf(n), nos.indexOf(perto[0][0])])
    if (perto[1] && r() < 0.35 && perto[1][1] < 260) links.push([nos.indexOf(n), nos.indexOf(perto[1][0])])
    ligados.push(n)
  }
  return { nos, links }
}

async function iniciar(palco) {
  const secao = palco.closest('section')
  const canvas = palco.querySelector('canvas')
  const cabeca = palco.querySelector('.constelacao-cabeca')
  const ctx = canvas.getContext('2d')
  const parado = matchMedia('(prefers-reduced-motion: reduce)')
  // Cores dos tokens da ozati, resolvidas por uma sonda (light-dark() não serve direto no canvas) e relidas quando o tema muda
  const sonda = document.createElement('i'); sonda.hidden = true; document.body.append(sonda)
  const tok = (n) => { sonda.style.color = `var(${n})`; return getComputedStyle(sonda).color }
  const cor = {}
  const lerCores = () => Object.assign(cor, { texto: tok('--cor-texto'), linha: tok('--cor-linha-forte'), fundo: tok('--cor-superficie'), borda: tok('--cor-linha'), verde: tok('--cor-sucesso'), mudo: tok('--cor-texto-suave') })
  lerCores(); matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', lerCores)
  document.addEventListener('nave:tema', lerCores) // interruptor de tema do rodapé (componentes/tema)
  const setores = TRIPULACAO.map((t) => tok(t.token))
  const fonte = getComputedStyle(document.body).fontFamily
  const icone = [...document.querySelectorAll('.nave-icone path')].map((p) => new Path2D(p.getAttribute('d')))

  let sprites
  try { sprites = await criarSprites(128) } catch { return }

  let L = 0, A = 0, dpr = 1, celular = false, mapa, visivel = false, quadro = 0, ultimo = 0
  const pulsos = []

  function medir() {
    dpr = Math.min(2, devicePixelRatio || 1)
    L = palco.clientWidth; A = palco.clientHeight
    canvas.width = Math.round(L * dpr); canvas.height = Math.round(A * dpr)
    const eraCelular = celular
    celular = L < 700
    if (!mapa || eraCelular !== celular) mapa = montarMapa(celular)
  }

  function progresso() {
    if (parado.matches) return 0.62
    const r = secao.getBoundingClientRect()
    const curso = r.height - palco.clientHeight
    return curso > 0 ? limitar(-r.top / curso) : 0
  }

  // embaixo = false: o balão fica acima do ponto (x, y); true: abaixo
  function balao(x, y, texto, alfa, embaixo) {
    ctx.font = `500 ${celular ? 11.5 : 13}px ${fonte}`
    const w = ctx.measureText(texto).width + 24, h = celular ? 28 : 32
    const bx = limitar(x - w / 2, 8, L - w - 8), by = embaixo ? y : y - h
    ctx.globalAlpha = alfa
    ctx.fillStyle = cor.fundo; ctx.strokeStyle = cor.borda; ctx.lineWidth = 1
    ctx.beginPath(); ctx.roundRect(bx, by, w, h, 10); ctx.fill(); ctx.stroke()
    ctx.fillStyle = cor.texto; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'
    ctx.fillText(texto, bx + 12, by + h / 2 + 0.5)
  }

  function rotulo(x, y, texto, alfa) {
    ctx.globalAlpha = alfa
    ctx.font = `500 ${celular ? 11 : 12}px ${fonte}`
    ctx.fillStyle = cor.mudo; ctx.textAlign = 'center'; ctx.textBaseline = 'top'
    ctx.fillText(texto, x, y)
  }

  function desenhar(t) {
    const p = progresso()
    const e = suave(p)
    const topo = cabeca.offsetTop + cabeca.offsetHeight
    const cx = L / 2
    const cy = topo + (A - topo) * (celular ? 0.5 : 0.48)
    const z0 = celular ? 0.62 : 1, z1 = celular ? 0.2 : 0.3
    const z = z0 + (z1 - z0) * e
    const tam = 0.55 + 0.45 * ((z - z1) / (z0 - z1)) // os astronautas encolhem menos que as distâncias
    const alcance = 300 + e * (celular ? 1300 : 1900)
    const mexe = !parado.matches
    const pos = mapa.nos.map((n) => {
      const bob = mexe && n.fase !== undefined ? Math.sin(t / 1400 + n.fase) * 3 : 0
      const alfa = n.dist === 0 ? 1 : limitar((alcance - n.dist) / 160)
      return { x: cx + n.x * z, y: cy + n.y * z + bob, alfa }
    })

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, L, A)

    // Linhas pontilhadas
    ctx.lineCap = 'round'; ctx.setLineDash([0.5, 7]); ctx.lineWidth = 2; ctx.strokeStyle = cor.linha
    for (const [a, b] of mapa.links) {
      const al = Math.min(pos[a].alfa, pos[b].alfa)
      if (al <= 0.01) continue
      ctx.globalAlpha = al * 0.9
      ctx.beginPath(); ctx.moveTo(pos[a].x, pos[a].y); ctx.lineTo(pos[b].x, pos[b].y); ctx.stroke()
    }
    ctx.setLineDash([])

    // Mensagens passando pelas linhas
    if (mexe) {
      if (t - ultimo > (celular ? 260 : 150)) {
        ultimo = t
        const k = Math.floor(Math.random() * mapa.links.length)
        const [a, b] = mapa.links[k]
        if (Math.min(pos[a].alfa, pos[b].alfa) > 0.5) pulsos.push({ a, b, t0: t, cor: setores[mapa.nos[a].setor ?? mapa.nos[b].setor ?? 0] })
      }
      for (let i = pulsos.length - 1; i >= 0; i--) {
        const s = pulsos[i], f = (t - s.t0) / 1300
        if (f >= 1) { pulsos.splice(i, 1); continue }
        const pa = pos[s.a], pb = pos[s.b]
        ctx.globalAlpha = Math.sin(f * Math.PI)
        ctx.fillStyle = s.cor
        for (let j = 0; j < 3; j++) {
          const g = limitar(f - j * 0.04)
          ctx.beginPath(); ctx.arc(pa.x + (pb.x - pa.x) * g, pa.y + (pb.y - pa.y) * g, 2.6 - j * 0.6, 0, 7); ctx.fill()
        }
      }
    }

    // Astronautas
    mapa.nos.forEach((n, i) => {
      if (n.centro) return
      const q = pos[i]
      if (q.alfa <= 0.01) return
      const lado = n.r * 2 * tam * (n.lider !== undefined ? 1.1 : 1)
      ctx.globalAlpha = q.alfa
      ctx.drawImage(sprites[n.setor][n.exp], q.x - lado / 2, q.y - lado / 2, lado, lado)
    })

    // A nave no centro: o ícone da marca girando (uma volta a cada 8 s, como na barra)
    const c = pos[0], rc = 34 * (0.7 + 0.3 * tam)
    ctx.globalAlpha = 1
    ctx.fillStyle = cor.fundo; ctx.strokeStyle = cor.verde; ctx.lineWidth = 1.5
    ctx.shadowColor = cor.verde; ctx.shadowBlur = 18
    ctx.beginPath(); ctx.arc(c.x, c.y, rc, 0, 7); ctx.fill(); ctx.shadowBlur = 0; ctx.stroke()
    ctx.save(); ctx.translate(c.x, c.y); if (mexe) ctx.rotate((t / 8000) * Math.PI * 2)
    const esc = (rc * 1.15) / 23; ctx.scale(esc, esc); ctx.translate(-11.5, -11.5)
    ctx.fillStyle = cor.texto; icone.forEach((p) => ctx.fill(p)); ctx.restore()

    // Nomes e balões só no começo, quando dá para ler
    const alfaNome = 1 - limitar((p - 0.18) / 0.15)
    const alfaFala = 1 - limitar((p - 0.08) / 0.12)
    if (alfaNome > 0) {
      rotulo(c.x, c.y + rc + 8, 'Sua nave', alfaNome)
      // No celular os balões se revezam, um por vez, para não se cobrirem
      const daVez = parado.matches ? 0 : Math.floor(t / 2600) % LIDERES.length
      LIDERES.forEach((l, i) => {
        const q = pos[i + 1], rr = 30 * tam * 1.1
        rotulo(q.x, q.y + rr + 6, l.nome, alfaNome)
        if (alfaFala <= 0 || (celular && i !== daVez)) return
        const embaixo = mapa.nos[i + 1].y > 0
        balao(q.x, embaixo ? q.y + rr + 28 : q.y - rr - 8, l.fala, alfaFala, embaixo)
      })
    }

    // Nada passa por cima do título: a área do texto apaga o desenho, com uma borda suave
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'destination-out'
    const g = ctx.createLinearGradient(0, topo - 10, 0, topo + 50)
    g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, L, topo + 50)
    ctx.globalCompositeOperation = 'source-over'
  }

  function laco(t) {
    if (!visivel || parado.matches) { quadro = 0; return }
    desenhar(t)
    quadro = requestAnimationFrame(laco)
  }
  function ligar() {
    cancelAnimationFrame(quadro)
    if (parado.matches) { desenhar(0); return }
    if (visivel) quadro = requestAnimationFrame(laco)
  }

  palco.classList.add('is-live')
  medir()
  new ResizeObserver(() => { medir(); if (parado.matches || !visivel) desenhar(performance.now()) }).observe(palco)
  new IntersectionObserver(([en]) => { visivel = en.isIntersecting; ligar() }).observe(palco)
  parado.addEventListener('change', ligar)
  desenhar(performance.now())
}

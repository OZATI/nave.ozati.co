// Parede de escotilhas da chamada final: a versão da NAVE para a "colmeia" de mascotes do openbot.run.
// Cada escotilha é uma janela redonda da nave com um astronauta flutuando dentro (cor = setor).
// O centro fica vazio e escurecido para o título e o botão continuarem legíveis.
// Com "reduzir movimento" o quadro fica parado. Sem JavaScript fica só o texto.
import { criarSprites, EXPRESSOES } from './tripulacao-sprites.js?v=2'

const alvo = document.querySelector('[data-escotilhas]')
if (alvo) iniciar(alvo)

function rng(s) {
  return () => {
    s |= 0; s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

async function iniciar(secao) {
  const canvas = secao.querySelector('canvas')
  const ctx = canvas.getContext('2d')
  const parado = matchMedia('(prefers-reduced-motion: reduce)')
  // Cores dos tokens da ozati, resolvidas por uma sonda (light-dark() não serve direto no canvas) e relidas quando o tema muda
  const sonda = document.createElement('i'); sonda.hidden = true; document.body.append(sonda)
  const tok = (n) => { sonda.style.color = `var(${n})`; return getComputedStyle(sonda).color }
  const cor = {}
  const lerCores = () => Object.assign(cor, { aro: tok('--cor-linha-forte'), aroLuz: tok('--cor-texto-apagado'), vidro: tok('--cor-superficie'), fundo: tok('--cor-fundo'), parafuso: tok('--cor-linha'), reflexo: tok('--vidro-luz-suave') })
  lerCores(); matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', lerCores)
  document.addEventListener('nave:tema', lerCores) // interruptor de tema do rodapé (componentes/tema)

  let sprites
  try { sprites = await criarSprites(112) } catch { return }

  let L = 0, A = 0, dpr = 1, janelas = [], visivel = false, quadro = 0

  function montar() {
    dpr = Math.min(2, devicePixelRatio || 1)
    L = secao.clientWidth; A = secao.clientHeight
    canvas.width = Math.round(L * dpr); canvas.height = Math.round(A * dpr)
    const r = rng(1208)
    const raio = L < 700 ? 34 : 46
    const passoX = raio * 2 + (L < 700 ? 14 : 20)
    const passoY = passoX * 0.88
    janelas = []
    for (let linha = -1, y = -raio * 0.4; y < A + raio; linha++, y += passoY) {
      const desloc = linha % 2 ? passoX / 2 : 0
      for (let x = -passoX + desloc; x < L + passoX; x += passoX) {
        const vazia = r() < 0.16
        janelas.push({ x, y, raio, vazia, setor: Math.floor(r() * sprites.length), exp: EXPRESSOES[Math.floor(r() * EXPRESSOES.length)], fase: r() * 6.28, giro: (r() - 0.5) * 0.5, piscar: 2500 + r() * 6000 })
      }
    }
  }

  function janela(j, t, mexe) {
    const { x, y, raio } = j
    // Aro de metal com parafusos
    ctx.fillStyle = cor.parafuso
    ctx.beginPath(); ctx.arc(x, y, raio, 0, 7); ctx.fill()
    ctx.strokeStyle = cor.aro; ctx.lineWidth = 2
    ctx.beginPath(); ctx.arc(x, y, raio - 1, 0, 7); ctx.stroke()
    ctx.fillStyle = cor.aro
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2 + Math.PI / 8
      ctx.beginPath(); ctx.arc(x + Math.cos(a) * (raio - 5), y + Math.sin(a) * (raio - 5), 1.4, 0, 7); ctx.fill()
    }
    // Vidro escuro
    const ri = raio - 10
    ctx.save()
    ctx.beginPath(); ctx.arc(x, y, ri, 0, 7); ctx.fillStyle = cor.vidro; ctx.fill(); ctx.clip()
    if (!j.vazia) {
      const bob = mexe ? Math.sin(t / 1600 + j.fase) * ri * 0.08 : 0
      const rot = mexe ? Math.sin(t / 2300 + j.fase) * 0.12 + j.giro * 0.3 : j.giro * 0.3
      // Piscada: troca a expressão por "feliz" (olhos fechados em arco) por um instante
      const pisca = mexe && (t + j.fase * 1000) % j.piscar < 160
      const img = sprites[j.setor][pisca ? 'feliz' : j.exp]
      const lado = ri * 2.05
      ctx.translate(x, y + ri * 0.12 + bob); ctx.rotate(rot)
      ctx.drawImage(img, -lado / 2, -lado / 2, lado, lado)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    // Reflexo do vidro
    const g = ctx.createLinearGradient(x - ri, y - ri, x + ri * 0.2, y + ri * 0.2)
    g.addColorStop(0, cor.reflexo); g.addColorStop(0.45, 'transparent')
    ctx.fillStyle = g; ctx.fillRect(x - ri, y - ri, ri * 2, ri * 2)
    ctx.restore()
    ctx.strokeStyle = cor.aroLuz; ctx.globalAlpha *= 0.35; ctx.lineWidth = 1
    ctx.beginPath(); ctx.arc(x, y, ri, Math.PI * 1.05, Math.PI * 1.55); ctx.stroke()
  }

  function desenhar(t) {
    const mexe = !parado.matches
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, L, A)
    for (const j of janelas) { ctx.globalAlpha = 0.85; janela(j, t, mexe) }
    ctx.globalAlpha = 1
    // Centro escurecido (área do texto) e bordas que somem no fundo da página
    ctx.globalCompositeOperation = 'destination-out'
    const rx = Math.min(L * 0.47, 660), ry = A * 0.4
    ctx.save(); ctx.translate(L / 2, A / 2); ctx.scale(rx / ry, 1)
    const g = ctx.createRadialGradient(0, 0, ry * 0.62, 0, 0, ry * 1.3)
    g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g; ctx.fillRect(-ry * 2, -ry * 2, ry * 4, ry * 4); ctx.restore()
    const borda = Math.min(110, A * 0.18)
    const gt = ctx.createLinearGradient(0, 0, 0, borda); gt.addColorStop(0, 'rgba(0,0,0,1)'); gt.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = gt; ctx.fillRect(0, 0, L, borda)
    const gb = ctx.createLinearGradient(0, A - borda, 0, A); gb.addColorStop(0, 'rgba(0,0,0,0)'); gb.addColorStop(1, 'rgba(0,0,0,1)')
    ctx.fillStyle = gb; ctx.fillRect(0, A - borda, L, borda)
    ctx.globalCompositeOperation = 'source-over'
  }

  function laco(t) {
    if (!visivel || parado.matches) { quadro = 0; return }
    desenhar(t)
    quadro = requestAnimationFrame(laco)
  }
  function ligar() {
    cancelAnimationFrame(quadro)
    if (parado.matches) desenhar(0)
    else if (visivel) quadro = requestAnimationFrame(laco)
  }

  secao.classList.add('is-live')
  montar()
  new ResizeObserver(() => { montar(); desenhar(performance.now()) }).observe(secao)
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; ligar() }).observe(secao)
  parado.addEventListener('change', ligar)
  desenhar(performance.now())
}

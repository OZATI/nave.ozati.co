// Dinâmica espacial da página NAVE.
// Céu em 3 camadas de profundidade, estrelas cadentes, salto para a velocidade
// da luz (window.naveEspaco.saltar).
// Sem JavaScript, a página mostra o fundo do CSS e todo o conteúdo.
// Com "reduzir movimento" ligado, o céu fica parado e nada desliza.
//
// - Só acende depois da página carregada e com o navegador livre (CARGA.inicio).
// - Modo leve (data-carga="leve" no <html>, posto pelo script curto do <head> quando o aparelho pede
//   economia de dados ou a rede é 2G ou slow-2g; 3G não liga, o Chrome marca 3G em internet comum;
//   teste com ?carga=leve): céu parado, metade das estrelas.
// - Desenho barato: estrelas agrupadas por brilho (poucas pinturas por quadro em vez de uma por estrela),
//   30 quadros por segundo no céu calmo e a rolagem lida no evento, não dentro do quadro.
//
//   O laço só roda com a aba visível; com "menos movimento" ou modo leve
//   (economia de dados/2G) o céu é um quadro parado. data-ceu="parado" no <canvas> congela uma página à mão.
// - Nada de medir a página dentro do quadro: as áreas sem estrelas são medidas no início e ao redimensionar.
// - Tela de alta densidade limitada a 1,5x (o céu é enfeite; 2x custava quase o dobro de pixels).
(() => {
  const tela = document.getElementById('espaco')
  if (!tela || !tela.getContext) return

  // Parâmetros de carga do céu (mude aqui)
  const CARGA = {
    inicio: { esperaMaxMs: 2500 },   // espera o navegador livre, no máximo isso depois do load
    quadroCalmoMs: 1000 / 30,        // céu calmo a 30 qps; salto e cadentes a 60
    densidade: 3600,                 // 1 estrela a cada N px² da tela
    estrelas: { min: 90, max: 460 },
    leve: { fator: .5, dprMax: 1 },  // modo leve: metade das estrelas, sem tela de alta densidade
    dprMax: 1.5,
    niveisBrilho: 10,                // grupos de brilho por quadro
  }

  const ctx = tela.getContext('2d')
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)')
  const leve = document.documentElement.getAttribute('data-carga') === 'leve'
  // vivo: toda página com o canvas (data-ceu="parado" desliga numa página)
  const vivo = tela.dataset.ceu !== 'parado'
  const parado = () => !vivo || leve || reduzir.matches
  // Céu monocromático, como a marca: estrelas na cor do texto da ozati (brancas no escuro, grafite no claro).
  // A sonda resolve o token (light-dark() não serve direto no canvas) e relê quando o tema muda.
  const sonda = document.createElement('i'); sonda.hidden = true; document.body.append(sonda)
  const corTexto = () => { sonda.style.color = 'var(--cor-texto)'; return getComputedStyle(sonda).color }
  let branco = corTexto()

  let L = 0, A = 0, estrelas = [], cadentes = [], quadro = 0, ultimo = 0, aceso = false
  let mouseX = 0, mouseY = 0, alvoX = 0, alvoY = 0, rolagem = 0
  let salto = 0, saltoAlvo = 0, proximaCadente = 0
  let naTela = true // a abertura da Home está visível (só conta no céu vivo)
  let tempo = 0     // último instante desenhado: o céu congela no mesmo brilho em que parou
  const N = CARGA.niveisBrilho
  const pontos = Array.from({ length: N }, () => new Path2D())
  const halos = Array.from({ length: N }, () => new Path2D())

  // O céu é fixo na janela e fica atrás da página toda: está sempre à vista, então anda sempre (menos aba oculta).
  const abertura = null
  let fimAbertura = 0
  // A rolagem é lida só no aviso de rolagem e na medição (ler scrollY dentro do quadro força o navegador a refazer
  // o layout quando outra coisa da página mexeu nele; desempenho, 10/12)
  let rolY = 0
  const lerRolagem = () => { rolY = vivo ? scrollY : 0; rolagem = rolY }

  function nova(perto) {
    const z = Math.random() ** 1.6 // mais estrelas ao fundo que na frente
    return {
      x: perto ? L / 2 + (Math.random() - .5) * L * .3 : Math.random() * L,
      y: perto ? A / 2 + (Math.random() - .5) * A * .3 : Math.random() * A,
      z,
      r: .35 + z * 1.4,
      a: .35 + Math.random() * .65,
      fase: Math.random() * 6.283,
      ritmo: .4 + Math.random() * 1.4,
    }
  }

  // Áreas sem estrelas: elementos com data-sem-estrelas (textos da abertura, nas variantes) ficam limpos.
  // Medidas fora do quadro (início e redimensionar), em coordenadas da página; o quadro só subtrai a rolagem.
  // (só no céu vivo: o céu parado não acompanha a rolagem, então não tem como seguir o texto)
  const semEstrelas = vivo ? [...document.querySelectorAll('[data-sem-estrelas]')] : []
  let areas = []
  function medirAreas() {
    const y0 = scrollY
    areas = semEstrelas.map((el) => el.getBoundingClientRect())
      .filter((r) => r.width)
      .map((r) => ({ x: r.left - 16, y: r.top + y0 - 12, l: r.width + 32, a: r.height + 24 }))
    fimAbertura = abertura ? abertura.getBoundingClientRect().bottom + y0 : 0
    lerRolagem()
  }

  function montar() {
    const dpr = Math.min(devicePixelRatio || 1, leve ? CARGA.leve.dprMax : CARGA.dprMax)
    L = innerWidth; A = innerHeight
    tela.width = Math.round(L * dpr); tela.height = Math.round(A * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const { min, max } = CARGA.estrelas
    const total = Math.round(Math.max(min, Math.min(max, L * A / CARGA.densidade)) * (leve ? CARGA.leve.fator : 1))
    estrelas = Array.from({ length: total }, () => nova(false))
    medirAreas()
    if (!quadro) desenhar(tempo)
  }

  function lancarCadente() {
    const ang = Math.PI * (.72 + Math.random() * .12) // de cima à direita para baixo à esquerda
    const vel = 9 + Math.random() * 6
    cadentes.push({ x: L * (.35 + Math.random() * .65), y: -20 + Math.random() * A * .35,
      vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, vida: 1 })
  }

  function desenhar(t) {
    tempo = t
    ctx.clearRect(0, 0, L, A)
    mouseX += (alvoX - mouseX) * .04
    mouseY += (alvoY - mouseY) * .04
    salto += (saltoAlvo - salto) * .08
    saltoAlvo *= .955
    const cx = L / 2, cy = A / 2
    const saltando = salto > .02
    const anda = quadro && !parado() // deriva e cadentes só com o laço ligado

    if (saltando) ctx.strokeStyle = branco
    else for (let i = 0; i < N; i++) { pontos[i] = new Path2D(); halos[i] = new Path2D() }

    for (const s of estrelas) {
      if (saltando) { // estrelas fogem do centro, como num salto
        const dx = s.x - cx, dy = s.y - cy
        s.x += dx * salto * .05 * (.3 + s.z)
        s.y += dy * salto * .05 * (.3 + s.z)
        if (s.x < -50 || s.x > L + 50 || s.y < -50 || s.y > A + 50) Object.assign(s, nova(true))
      } else if (anda) {
        s.x -= .03 + s.z * .12 // deriva lenta
      }
      // profundidade: as da frente andam mais com o mouse e a rolagem
      let x = s.x + mouseX * s.z * 22
      let y = s.y + mouseY * s.z * 22 - rolagem * s.z * .25
      x = ((x % L) + L) % L
      y = ((y % A) + A) % A
      const brilho = s.a * (.6 + .4 * Math.sin(t * .001 * s.ritmo + s.fase))
      if (saltando) {
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy) || 1
        const rastro = salto * (20 + s.z * 140)
        ctx.globalAlpha = Math.min(.6, brilho * .5 + salto * .3)
        ctx.lineWidth = s.r
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - dx / d * rastro, y - dy / d * rastro); ctx.stroke()
      } else {
        const nivel = Math.min(N - 1, Math.floor(brilho * N))
        pontos[nivel].moveTo(x + s.r, y); pontos[nivel].arc(x, y, s.r, 0, 6.283)
        if (s.z > .8) { halos[nivel].moveTo(x + s.r * 4, y); halos[nivel].arc(x, y, s.r * 4, 0, 6.283) } // as mais próximas ganham um halo
      }
    }

    if (!saltando) { // uma pintura por nível de brilho, não uma por estrela
      ctx.fillStyle = branco
      for (let i = 0; i < N; i++) {
        const alfa = (i + .5) / N
        ctx.globalAlpha = alfa; ctx.fill(pontos[i])
        ctx.globalAlpha = alfa * .18; ctx.fill(halos[i])
      }
    }

    if (anda) {
      if (t > proximaCadente) { if (proximaCadente) lancarCadente(); proximaCadente = t + 3500 + Math.random() * 6000 }
      for (const c of cadentes) {
        c.x += c.vx; c.y += c.vy; c.vida -= .012
        const grad = ctx.createLinearGradient(c.x, c.y, c.x - c.vx * 14, c.y - c.vy * 14)
        grad.addColorStop(0, branco); grad.addColorStop(1, 'transparent')
        ctx.globalAlpha = Math.max(0, c.vida)
        ctx.strokeStyle = grad; ctx.lineWidth = 1.6
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x - c.vx * 14, c.y - c.vy * 14); ctx.stroke()
      }
      cadentes = cadentes.filter(c => c.vida > 0 && c.x > -200 && c.y < A + 200)
    }
    ctx.globalAlpha = 1
    // apaga o céu atrás dos textos marcados (medidos fora do quadro; aqui só desconta a rolagem)
    const y0 = rolY
    for (const r of areas) {
      const top = r.y - y0
      if (top + r.a < 0 || top > A) continue
      ctx.clearRect(r.x, top, r.l, r.a)
    }
  }

  const agitado = () => salto > .02 || saltoAlvo > .02 || cadentes.length > 0
  const deveAndar = () => aceso && !parado() && !document.hidden && naTela

  function rodar(t) {
    if (!deveAndar() && !agitado()) { quadro = 0; cadentes = []; desenhar(tempo); return } // para e congela
    quadro = requestAnimationFrame(rodar)
    if (!agitado() && t - ultimo < CARGA.quadroCalmoMs - 2) return
    ultimo = t
    desenhar(t)
  }
  function ligar() {
    if (!aceso) return
    if (deveAndar() || agitado()) { if (!quadro) quadro = requestAnimationFrame(rodar) }
    else if (quadro) { cancelAnimationFrame(quadro); quadro = 0; desenhar(tempo) }
  }
  // céu parado: um quadro só, quando algo muda (tema, tamanho, rolagem na abertura da Home)
  let pedido = 0
  const redesenhar = () => { if (aceso && !quadro && !pedido) pedido = requestAnimationFrame(() => { pedido = 0; desenhar(tempo) }) }
  const trocarTema = () => { branco = corTexto(); redesenhar() }

  function acender() {
    aceso = true
    montar(); ligar()
    if (!reduzir.matches) tela.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: 'ease-out' })
    addEventListener('resize', () => { clearTimeout(montar.t); montar.t = setTimeout(montar, 150) })
    if (vivo) {
      addEventListener('pointermove', e => { if (quadro) { alvoX = e.clientX / L - .5; alvoY = e.clientY / A - .5 } }, { passive: true })
      // a rolagem leva as estrelas junto (paralaxe); com o laço parado, um quadro novo por rolagem
      addEventListener('scroll', () => {
        const antes = rolagem
        lerRolagem()
        if (rolagem !== antes || areas.length) redesenhar()
      }, { passive: true })
    }
    document.addEventListener('visibilitychange', ligar)
    reduzir.addEventListener?.('change', ligar)
    matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', trocarTema)
    document.addEventListener('nave:tema', trocarTema) // interruptor de tema do rodapé (componentes/tema)
  }

  // Salto: chamado pelos botões do plano de voo e pela decolagem (T-0). Liga o laço só durante o salto.
  window.naveEspaco = { saltar(forca = 1) { if (aceso && vivo && !leve && !reduzir.matches) { saltoAlvo = Math.max(saltoAlvo, forca); ligar() } } }
  document.querySelectorAll('a[href="#plano"]').forEach(a => a.addEventListener('click', () => window.naveEspaco.saltar(.9)))

  // Acende depois do load, quando o navegador estiver livre
  const quandoLivre = () => (window.requestIdleCallback
    ? requestIdleCallback(acender, { timeout: CARGA.inicio.esperaMaxMs })
    : setTimeout(acender, 200))
  if (document.readyState === 'complete') quandoLivre()
  else addEventListener('load', quandoLivre, { once: true })
  // A entrada das seções ao rolar é da ozati (.reveal e .reveal-group); quem as roda uma vez é o estilo/nave-nav.js.
})()

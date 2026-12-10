#!/usr/bin/env node
// Orçamento de desempenho da PÁGINA INTEIRA (QA de arquitetura da NAVE).
//
// Para cada página de orcamento.json mede, num Chrome sem tela:
//   1. Carga, com Lighthouse em celular e 4G lento (mediana de N rodadas): LCP, TBT, CLS,
//      número de arquivos por tipo e KB (estimado com gzip, porque o mockup não comprime).
//   2. Página parada, com Puppeteer: depois de 5 s sem ninguém mexer, por 5 s conta
//      animações rodando (e quantas estão fora da tela), laços de requestAnimationFrame,
//      quadros longos (Long Animation Frames) e o tamanho dos canvas.
//      Roda em celular (CPU 4x mais lenta) e em computador (1440 px, sem freio).
// Compara com os limites de orcamento.json e diz o que reprova.
//
// Uso:
//   node orcamento-pagina.mjs                         # mockup local, 4 páginas, 3 rodadas
//   node orcamento-pagina.mjs --base https://nave.ozati.co/ --vezes 5
//   node orcamento-pagina.mjs --so home,blog --json   # só a linha JSON no fim
// Saída: tabela + 1 linha JSON. Código 0 = aprovado, 1 = reprovado, 2 = erro ao rodar.
// Relatórios (JSON completo e Lighthouse em HTML) em ./relatorios/.
// Chrome: usa CHROME_PATH, senão o Google Chrome instalado.

import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer-core'
import lighthouse from 'lighthouse'

const AQUI = dirname(fileURLToPath(import.meta.url))
const CFG = JSON.parse(readFileSync(join(AQUI, 'orcamento.json'), 'utf8'))
const RELATORIOS = join(AQUI, 'relatorios')

// ------------------------------------------------------------------ argumentos
function args() {
  const a = { base: CFG.base_padrao, vezes: 3, so: null, json: false, rotulo: '' }
  const v = process.argv.slice(2)
  for (let i = 0; i < v.length; i++) {
    if (v[i] === '--base') a.base = v[++i]
    else if (v[i] === '--vezes') a.vezes = Math.max(1, Number(v[++i]) || 1)
    else if (v[i] === '--so') a.so = v[++i].split(',')
    else if (v[i] === '--json') a.json = true
    else if (v[i] === '--rotulo') a.rotulo = v[++i].replace(/[^\w-]/g, '')
    else { console.error(`argumento desconhecido: ${v[i]}`); process.exit(2) }
  }
  if (!a.base.endsWith('/')) a.base += '/'
  return a
}

function acharChrome() {
  const opcoes = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  const c = opcoes.find(p => p && existsSync(p))
  if (!c) throw new Error('Chrome não encontrado (defina CHROME_PATH)')
  return c
}

// Porta de depuração escolhida pelo sistema: vários testes podem rodar ao mesmo tempo no mesmo computador.
const lancarChrome = () => puppeteer.launch({
  executablePath: acharChrome(), headless: true,
  args: ['--no-sandbox', '--disable-gpu', '--no-first-run', '--remote-debugging-port=0'],
})

const mediana = xs => {
  const v = xs.filter(x => x != null).sort((p, q) => p - q)
  return v.length ? v[Math.floor(v.length / 2)] : null
}
const r1 = x => (x == null ? null : Math.round(x * 10) / 10)

// ------------------------------------------------------------------ 1. carga (Lighthouse)
async function carga(url, vezes) {
  const rede = CFG.rede_celular
  const rodadas = []
  for (let i = 0; i < vezes; i++) {
    // Uma rodada que o Chrome não consegue pintar (NO_FCP, acontece de vez em quando) é repetida até 2 vezes.
    let r
    for (let tentativa = 1; tentativa <= 3; tentativa++) {
      // Chrome novo a cada rodada: o Lighthouse trava (NO_FCP) quando reaproveita o mesmo Chrome em algumas páginas.
      const navegador = await lancarChrome()
      try {
        r = await lighthouse(url, {
        port: Number(new URL(navegador.wsEndpoint()).port), output: ['json', 'html'], logLevel: 'error',
        onlyCategories: ['performance'], formFactor: 'mobile',
        throttlingMethod: 'simulate',
        throttling: { rttMs: rede.rtt_ms, throughputKbps: rede.kbps_down, cpuSlowdownMultiplier: rede.cpu_mais_lenta },
        })
      } finally { await navegador.close() }
      if (!r.lhr.runtimeError) break
      if (tentativa === 3 || r.lhr.runtimeError.code !== 'NO_FCP') throw new Error(`Lighthouse: ${r.lhr.runtimeError.message}`)
    }
    rodadas.push(r)
  }
  const num = (r, id) => r.lhr.audits[id]?.numericValue ?? null
  const ordem = [...rodadas].sort((p, q) => num(p, 'largest-contentful-paint') - num(q, 'largest-contentful-paint'))
  const meio = ordem[Math.floor(ordem.length / 2)]
  const itens = (meio.lhr.audits['network-requests']?.details?.items || []).filter(it => /^https?:/.test(it.url))

  // KB com gzip: o mockup (python http.server) não comprime, então estimamos o que a Hostinger mandaria.
  const porTipo = {}
  let kbTotal = 0, kbHtml = 0
  for (const it of itens) {
    const tipo = it.resourceType || 'Other'
    porTipo[tipo] = (porTipo[tipo] || 0) + 1
    let kb = (it.transferSize || 0) / 1024
    const comprimivel = ['Document', 'Stylesheet', 'Script', 'Fetch', 'XHR'].includes(tipo) || /\.(svg|json)(\?|$)/.test(it.url)
    if (comprimivel && it.statusCode === 200) {
      try {
        const corpo = Buffer.from(await (await fetch(it.url)).arrayBuffer())
        const enc = (it.responseHeaders || []).find?.(h => /content-encoding/i.test(h.name))
        kb = enc ? kb : gzipSync(corpo, { level: 6 }).length / 1024
      } catch { /* fica o tamanho transferido */ }
    }
    kbTotal += kb
    if (tipo === 'Document' && !kbHtml) kbHtml = kb
  }
  return {
    lcp_s: r1(mediana(rodadas.map(r => num(r, 'largest-contentful-paint'))) / 1000),
    fcp_s: r1(mediana(rodadas.map(r => num(r, 'first-contentful-paint'))) / 1000),
    tbt_ms: Math.round(mediana(rodadas.map(r => num(r, 'total-blocking-time')))),
    cls: Math.round(mediana(rodadas.map(r => num(r, 'cumulative-layout-shift'))) * 1000) / 1000,
    nota: mediana(rodadas.map(r => Math.round((r.lhr.categories.performance.score || 0) * 100))),
    notas: rodadas.map(r => Math.round((r.lhr.categories.performance.score || 0) * 100)),
    arquivos: itens.length,
    arquivos_css: porTipo.Stylesheet || 0,
    arquivos_js: porTipo.Script || 0,
    arquivos_por_tipo: porTipo,
    kb_total: r1(kbTotal),
    kb_html: r1(kbHtml),
    html_relatorio: meio.report[1],
  }
}

// ------------------------------------------------------------------ 2. página parada (Puppeteer)
// Roda antes de qualquer script da página: conta requestAnimationFrame por ponto do código e
// guarda os quadros longos. Só conta quando __orc.ativo = true (durante a janela).
const ESPIAO = () => {
  const st = (window.__orc = { ativo: false, raf: {}, quadros: 0, loaf: [] })
  const original = window.requestAnimationFrame.bind(window)
  window.requestAnimationFrame = function (cb) {
    if (st.ativo) {
      const linha = (new Error().stack || '').split('\n')[2] || '?'
      const onde = linha.trim().replace(/^at\s+/, '').replace(/\?v=[^:)]+/, '').replace(/^.*\((.*)\)$/, '$1')
      st.raf[onde] = (st.raf[onde] || 0) + 1
    }
    return original(cb)
  }
  const conta = () => { if (st.ativo) st.quadros++; original(conta) }
  original(conta)
  try {
    new PerformanceObserver(l => {
      for (const e of l.getEntries()) if (st.ativo) st.loaf.push({ d: e.duration, b: e.blockingDuration })
    }).observe({ type: 'long-animation-frame', buffered: false })
  } catch { st.semLoaf = true }
}

const COLETA = (minPorS, janelaS) => {
  const st = window.__orc
  st.ativo = false
  const vw = innerWidth, vh = innerHeight
  const rodando = document.getAnimations().filter(a => a.playState === 'running')
  const fora = rodando.filter(a => {
    const el = a.effect && a.effect.target
    if (!el || !el.getBoundingClientRect) return false
    const r = el.getBoundingClientRect()
    return r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw || (r.width === 0 && r.height === 0)
  })
  const nomes = {}
  for (const a of rodando) {
    const n = a.animationName || a.transitionProperty || a.id || 'web-animation'
    nomes[n] = (nomes[n] || 0) + 1
  }
  // Laço = ponto do código que pede quadro de novo em pelo menos metade dos quadros da janela
  // (página travada desenha poucos quadros) ou acima do mínimo por segundo.
  const lacos = Object.entries(st.raf).filter(([, n]) => n >= 3 && (n >= st.quadros / 2 || n / janelaS >= minPorS))
    .sort((p, q) => q[1] - p[1]).map(([onde, n]) => ({ onde: onde.replace(location.origin, ''), por_s: Math.round(n / janelaS) }))
  const canvas = [...document.querySelectorAll('canvas')].map(c => c.width * c.height)
  return {
    animacoes_ativas: rodando.length,
    animacoes_fora_da_tela: fora.length,
    animacoes_infinitas: rodando.filter(a => a.effect?.getTiming().iterations === Infinity).length,
    animacoes_por_nome: Object.fromEntries(Object.entries(nomes).sort((p, q) => q[1] - p[1]).slice(0, 8)),
    lacos_raf: lacos.length,
    lacos,
    quadros_por_s: Math.round(st.quadros / janelaS),
    quadros_longos: st.loaf.length,
    bloqueio_parado_ms: Math.round(st.loaf.reduce((s, e) => s + (e.b || 0), 0)),
    quadros_longos_ms: Math.round(st.loaf.reduce((s, e) => s + e.d, 0)),
    sem_loaf: !!st.semLoaf,
    canvas: canvas.length,
    elementos_dom: document.getElementsByTagName('*').length,
    canvas_megapixels: Math.round(Math.max(0, ...canvas) / 1e5) / 10,
  }
}

async function parado(browser, url, modo) {
  const ctx = await browser.createBrowserContext()
  const page = await ctx.newPage()
  try {
    const cdp = await page.createCDPSession()
    if (modo === 'celular') {
      await page.setViewport({ width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true })
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: CFG.rede_celular.cpu_mais_lenta })
    } else {
      await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 })
    }
    await page.evaluateOnNewDocument(ESPIAO)
    await page.goto(url, { waitUntil: 'load', timeout: 60000 })
    const { espera_s, janela_s, laco_min_chamadas_por_s } = CFG.parado
    await new Promise(r => setTimeout(r, espera_s * 1000))
    await page.evaluate(() => { window.__orc.ativo = true })
    await new Promise(r => setTimeout(r, janela_s * 1000))
    return await page.evaluate(COLETA, laco_min_chamadas_por_s, janela_s)
  } finally {
    await ctx.close()
  }
}

// ------------------------------------------------------------------ veredito
function conferir(medidas, grupo) {
  const lim = CFG.limites[grupo], linhas = []
  for (const [k, l] of Object.entries(lim)) {
    if (k.startsWith('_')) continue
    const v = medidas[k]
    const passou = v == null ? null : v <= l.max
    linhas.push({ medida: k, valor: v, max: l.max, reprova: l.reprova, passou })
  }
  return linhas
}

async function main() {
  const a = args()
  const paginas = CFG.paginas.filter(p => !a.so || a.so.includes(p.id))
  mkdirSync(RELATORIOS, { recursive: true })
  // Sanidade da rede: 3 pedidos pequenos. Rede ruim no computador de quem mede inflaria LCP e TBT sem culpa da página.
  const tempos = []
  for (let i = 0; i < 3; i++) {
    const t0 = Date.now()
    try { await (await fetch(a.base + 'robots.txt', { signal: AbortSignal.timeout(30000) })).arrayBuffer() } catch { /* conta o tempo */ }
    tempos.push(Date.now() - t0)
  }
  const redeMs = mediana(tempos)
  const redeRuim = redeMs > 800
  if (!a.json) process.stderr.write(`rede: pedido pequeno leva ${redeMs} ms${redeRuim ? ' (RUIM: LCP e TBT desta rodada não são confiáveis; contagens valem)' : ''}\n`)
  const browser = await lancarChrome()
  const resultado = { teste: 'orcamento-pagina-inteira', rotulo: a.rotulo, base: a.base, vezes: a.vezes, quando: new Date().toISOString(), rede_ms: redeMs, rede_ruim: redeRuim, paginas: {} }
  let erro = null
  try {
    for (const p of paginas) {
      // No ar, o blog do ozati.co mora em outro subdomínio: 'no_ar' vale só quando a base é o endereço de produção.
      const url = p.no_ar && new URL(a.base).host === CFG.host_producao ? p.no_ar : a.base + p.caminho
      if (!a.json) process.stderr.write(`medindo ${p.nome} (${url})...\n`)
      const c = await carga(url, a.vezes)
      const pc = await parado(browser, url, 'celular')
      const pd = await parado(browser, url, 'computador')
      c.elementos_dom = pd.elementos_dom
      const carimbo = resultado.quando.slice(0, 16).replace(/[:T]/g, '-') + (a.rotulo ? '_' + a.rotulo : '')
      writeFileSync(join(RELATORIOS, `${carimbo}_${p.id}_lighthouse.html`), c.html_relatorio)
      delete c.html_relatorio
      // Reprova pelo pior caso entre celular e computador.
      const pior = {}
      for (const k of Object.keys(CFG.limites.parado)) if (!k.startsWith('_')) pior[k] = Math.max(pc[k] ?? 0, pd[k] ?? 0)
      const linhas = [...conferir(c, 'carga'), ...conferir(c, 'peso'), ...conferir(pior, 'parado')]
      const falhas = linhas.filter(l => l.passou === false && l.reprova).map(l => l.medida)
      const avisos = linhas.filter(l => l.passou === false && !l.reprova).map(l => l.medida)
      resultado.paginas[p.id] = { nome: p.nome, url, ok: falhas.length === 0, falhas, avisos, carga: c, parado_celular: pc, parado_computador: pd, linhas }
    }
  } catch (e) {
    erro = String(e && e.message || e).slice(0, 300)
  } finally {
    await browser.close()
  }

  const todas = Object.values(resultado.paginas)
  resultado.ok = !erro && todas.length === paginas.length && todas.every(p => p.ok)
  if (erro) resultado.erro = erro
  const arquivo = join(RELATORIOS, `${resultado.quando.slice(0, 16).replace(/[:T]/g, '-')}${a.rotulo ? '_' + a.rotulo : ''}_orcamento.json`)
  writeFileSync(arquivo, JSON.stringify(resultado, null, 2))

  if (!a.json) {
    for (const p of todas) {
      console.log(`\n${p.ok ? 'APROVADA ' : 'REPROVADA'}  ${p.nome}  ${p.url}`)
      for (const l of p.linhas) {
        const m = l.passou == null ? '  ' : l.passou ? 'ok' : l.reprova ? 'XX' : '!!'
        console.log(`  ${m}  ${l.medida.padEnd(24)} ${String(l.valor).padStart(8)}   (limite ${l.max})`)
      }
      const lacos = [...p.parado_celular.lacos, ...p.parado_computador.lacos].map(x => x.onde)
      if (lacos.length) console.log(`      laços: ${[...new Set(lacos)].slice(0, 6).join(' · ')}`)
      console.log(`      animações por nome: ${JSON.stringify(p.parado_computador.animacoes_por_nome)}`)
    }
    console.log(`\nRelatório completo: ${arquivo}`)
    if (redeRuim) console.log(`AVISO: rede lenta no computador (${redeMs} ms por pedido pequeno). Meça de novo ou use o runner do GitHub.`)
    console.log(erro ? `ERRO AO RODAR: ${erro}` : resultado.ok ? 'RESULTADO: APROVADO'
      : 'RESULTADO: REPROVADO: ' + todas.filter(p => !p.ok).map(p => `${p.nome} (${p.falhas.join(', ')})`).join('; '))
  }
  const resumo = { ok: resultado.ok, teste: resultado.teste, base: a.base, erro: resultado.erro,
    paginas: Object.fromEntries(todas.map(p => [p.nome, { ok: p.ok, falhas: p.falhas,
      lcp_s: p.carga.lcp_s, tbt_ms: p.carga.tbt_ms, cls: p.carga.cls, arquivos: p.carga.arquivos, kb_total: p.carga.kb_total,
      animacoes: Math.max(p.parado_celular.animacoes_ativas, p.parado_computador.animacoes_ativas),
      lacos_raf: Math.max(p.parado_celular.lacos_raf, p.parado_computador.lacos_raf),
      bloqueio_parado_ms: Math.max(p.parado_celular.bloqueio_parado_ms, p.parado_computador.bloqueio_parado_ms) }])) }
  console.log(JSON.stringify(resumo))
  process.exit(erro ? 2 : resultado.ok ? 0 : 1)
}

main().catch(e => { console.log(JSON.stringify({ ok: false, erro: String(e.message || e).slice(0, 300) })); process.exit(2) })

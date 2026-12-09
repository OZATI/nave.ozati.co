// Astronautas da NAVE prontos para canvas: o mesmo desenho do mascote (mascote/nave-tripulante.js),
// pintado uma vez por cor e expressão numa imagem, para desenhar centenas sem pesar a página.
// As cores vêm dos tokens da página (--setor-*); o tom escuro do corpo sai da mistura com preto.
// Formatos e peças (antenas, anel, orelhas) vêm do próprio componente (NaveTripulante.FORMATOS), para
// o canvas e a página desenharem os mesmos 8 tripulantes da seção 03.

// Mesma ordem da seção 03. Os 3 primeiros são os setores originais (a constelação usa 0, 1 e 2 como líderes).
export const TRIPULACAO = [
  { token: '--setor-atendimento', tipo: 'astronauta' },
  { token: '--setor-marketing', tipo: 'alien' },
  { token: '--setor-operacoes', tipo: 'robo' },
  { token: '--setor-vendas', tipo: 'gato' },
  { token: '--setor-financeiro', tipo: 'gota' },
  { token: '--setor-agenda', tipo: 'nuvem' },
  { token: '--setor-pesquisa', tipo: 'planeta' },
  { token: '--setor-pessoas', tipo: 'polvo' },
]
const CORPO_PADRAO = 'M100 46c34 0 56 23 56 56v26c0 28-22 42-56 42s-56-14-56-42v-26c0-33 22-56 56-56z'
const formatos = () => customElements.get('nave-tripulante')?.FORMATOS

// Expressões: olhos normais, olhar para o lado e feliz (sorriso), como os estados do mascote.
const OLHOS = {
  normal: '<rect x="73" y="88" width="17" height="31" rx="8.5"/><rect x="110" y="88" width="17" height="31" rx="8.5"/>',
  lado: '<rect x="81" y="86" width="17" height="31" rx="8.5"/><rect x="118" y="86" width="17" height="31" rx="8.5"/>',
  feliz: '<path d="M70 106q11-17 22 0M108 106q11-17 22 0" stroke="#f4f1e8" stroke-width="9" fill="none" stroke-linecap="round"/>',
}
export const EXPRESSOES = Object.keys(OLHOS)

function escurecer(hex, quanto = 0.42) {
  const n = parseInt(hex.replace('#', ''), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * (1 - quanto)))
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('')
}

function svg(claro, escuro, expressao, id, tipo) {
  const F = formatos()
  const corpo = F?.CORPO[tipo] ?? CORPO_PADRAO
  const p = F ? F.partes(tipo, claro, true) : { antena: '', anelAtras: '', anelFrente: '', orelhas: '' }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <radialGradient id="c${id}" cx=".38" cy=".28" r=".85"><stop offset="0" stop-color="${claro}"/><stop offset="1" stop-color="${escuro}"/></radialGradient>
    <radialGradient id="v${id}" cx=".5" cy=".45" r=".52"><stop offset=".7" stop-color="#bcd4ff" stop-opacity="0"/><stop offset="1" stop-color="#bcd4ff" stop-opacity=".28"/></radialGradient>
    <filter id="p${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 .9 0 -.32" result="g"/>
      <feComposite in="g" in2="d" operator="in" result="brilho"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="brilho"/></feMerge>
    </filter>
  </defs>
  ${p.antena}${p.anelAtras}
  <path d="${corpo}" fill="url(#c${id})" filter="url(#p${id})"/>${p.orelhas}
  <g fill="#f4f1e8">${OLHOS[expressao]}</g>${p.anelFrente}
  <circle cx="100" cy="100" r="78" fill="url(#v${id})" stroke="#e9ecff" stroke-opacity=".75" stroke-width="3"/>
  <path d="M45 72c10-22 28-34 48-37" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/>
  <path d="M52 164c14 12 30 17 48 17s34-5 48-17" stroke="#f4f1e8" stroke-width="13" stroke-linecap="round" fill="none"/>
  <circle cx="100" cy="181" r="5" fill="#10b981"/>
</svg>`
}

function carregar(texto, lado) {
  return new Promise((ok, erro) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = c.height = lado
      c.getContext('2d').drawImage(img, 0, 0, lado, lado)
      ok(c)
    }
    img.onerror = erro
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(texto)
  })
}

// Lê as cores dos setores nos tokens. O astronauta de atendimento usa o par exato do mascote.
// Token que faltar (página sem as cores novas) cai na cor padrão do formato.
export function coresDosSetores(el = document.documentElement) {
  const css = getComputedStyle(el)
  const ler = (nome) => css.getPropertyValue(nome).trim()
  return TRIPULACAO.map(({ token: nome, tipo }) => {
    const claro = ler(nome) || formatos()?.CORES[tipo]?.[0] || '#6d7cff'
    return { nome, tipo, claro, escuro: nome === '--setor-atendimento' ? '#3f46c9' : escurecer(claro) }
  })
}

let seq = 0
// sprites[setor][expressao] = canvas quadrado de `lado` px (desenho em 200x200 escalado).
// Espera o componente registrar os formatos (no máximo 1,5 s; sem ele, todos saem no formato do astronauta).
export async function criarSprites(lado = 160) {
  if (!formatos()) await Promise.race([customElements.whenDefined('nave-tripulante'), new Promise((ok) => setTimeout(ok, 1500))])
  const setores = coresDosSetores()
  return Promise.all(setores.map(async ({ claro, escuro, tipo }) => {
    const porExpressao = {}
    await Promise.all(EXPRESSOES.map(async (exp) => { porExpressao[exp] = await carregar(svg(claro, escuro, exp, ++seq, tipo), lado) }))
    return porExpressao
  }))
}

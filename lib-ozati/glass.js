// Vidro interativo: (1) passa ao CSS (--toque-x, --toque-y) o ponto onde o dedo ou o cursor toca o
// controle, para o brilho do glass.css acender dali, como no Liquid Glass; (2) nos navegadores que
// aplicam filtro SVG no fundo (Chrome e Edge), liga a lente de verdade: a borda do vidro entorta o que
// está atrás, com o vermelho, o verde e o azul desviando quase igual (a dispersão fica num fio discreto).
// Nos outros, e com transparência reduzida, o vidro fica sem a lente; nada mais depende disto.
const GLASS_CONTROLS = '.button, .button-icon, .filter-option';
const LENS_ID = 'vidro-lente';

function markTouchPoint(event) {
  const control = event.target.closest(GLASS_CONTROLS);
  if (!control) {
    return;
  }
  const box = control.getBoundingClientRect();
  control.style.setProperty('--toque-x', `${event.clientX - box.left}px`);
  control.style.setProperty('--toque-y', `${event.clientY - box.top}px`);
}

// Mapa da lente: vermelho desloca na horizontal e verde na vertical; o miolo é neutro (128), então só
// a faixa perto da borda entorta, mais forte na quina, como no vidro da Apple
function lensMap() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="none">
    <defs>
      <linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
      <filter id="f"><feGaussianBlur stdDeviation="16"/></filter>
    </defs>
    <rect width="400" height="400" fill="url(#x)"/>
    <rect width="400" height="400" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="40" y="50" width="320" height="300" rx="90" fill="rgb(128,128,0)" filter="url(#f)"/>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function enableLens() {
  const supportsBackdropFilter = 'userAgentData' in navigator && CSS.supports('backdrop-filter', 'blur(1px)');
  const prefersSolid = matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)').matches;
  if (!supportsBackdropFilter || prefersSolid) {
    return;
  }
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.style.position = 'absolute';
  svg.innerHTML = `<filter id="${LENS_ID}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feImage href="${lensMap()}" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="mapa"/>
    <feDisplacementMap in="SourceGraphic" in2="mapa" scale="8" xChannelSelector="R" yChannelSelector="G" result="desvioR"/>
    <feColorMatrix in="desvioR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="vermelho"/>
    <feDisplacementMap in="SourceGraphic" in2="mapa" scale="9" xChannelSelector="R" yChannelSelector="G" result="desvioG"/>
    <feColorMatrix in="desvioG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="verde"/>
    <feDisplacementMap in="SourceGraphic" in2="mapa" scale="10" xChannelSelector="R" yChannelSelector="G" result="desvioB"/>
    <feColorMatrix in="desvioB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="azul"/>
    <feBlend in="vermelho" in2="verde" mode="screen" result="vermelhoVerde"/>
    <feBlend in="vermelhoVerde" in2="azul" mode="screen"/>
  </filter>`;
  document.body.append(svg);
  document.documentElement.classList.add('has-lente');
}

document.addEventListener('pointerdown', markTouchPoint, { passive: true });
enableLens();

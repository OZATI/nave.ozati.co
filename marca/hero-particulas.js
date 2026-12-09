// Abertura da NAVE em bolinhas, com o mesmo código do nome OZATI da ozati.co (assets/lib/hero.js).
// O nome "nave" sai do SVG oficial, respira A/E junto com a marca da barra e vira o ícone girando.
// Com movimento reduzido nada começa e o SVG fica visível.
import { initOzatiParticles } from './particulas/particles.js';

const NOME = 2;
const ICONE = 1;
const HOLD_MS = 3600; // tempo em cada forma, igual à ozati.co
const RESPIRO_MS = 2600; // mesmo ciclo do respira-a/respira-e da barra
const ADIANTA_MS = 220; // as molas atrasam um pouco; o alvo anda na frente para casar com a barra

// Largura da tinta na fonte Nave Wdth, medida no navegador (canvas, 200 px):
// "a" com wdth 100 = 0,583 do "a" com wdth 175; "e" com wdth 175 = 1,724 do "e" com wdth 100.
// O SVG oficial é o estado A largo e E estreito; o outro estado troca as larguras.
const ESCALA_ALT = [1, 0.583, 1, 1.724]; // n, a, v, e

const canvas = document.querySelector('[data-particulas]');
const palco = canvas?.closest('[data-palco]');
const titulo = palco?.querySelector('.hero-titulo');
const logo = palco?.querySelector('.hero-logo');
const iconeSvg = document.querySelector('.nave-icone');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let controller = null;
// Tema trocado no rodapé (componentes/tema) ou no aparelho: o palco relê tinta e fundo
document.addEventListener('nave:tema', () => controller?.refreshColors());

function readPalette() {
  const style = getComputedStyle(canvas);
  return { ink: style.color, paper: style.backgroundColor };
}

function getLogoMetrics() {
  const canvasRect = canvas.getBoundingClientRect();
  const logoRect = logo.getBoundingClientRect();
  let focusY = 0.4;
  if (canvasRect.height > 0 && logoRect.height > 0) {
    focusY = (logoRect.top + logoRect.height * 0.5 - canvasRect.top) / canvasRect.height;
  }
  return { width: logoRect.width, height: logoRect.height, focusY };
}

// Posição alternativa de cada ponto do nome: cada letra encolhe ou alarga no próprio lugar,
// as seguintes andam junto, e o conjunto fica centrado.
function criaLogoAlt(vbW) {
  const letras = [...logo.querySelectorAll('path')]
    .map((p) => { const b = p.getBBox(); return [b.x, b.x + b.width]; })
    .sort((a, b) => a[0] - b[0]);
  if (letras.length !== ESCALA_ALT.length) return null;
  const novas = [];
  let x = letras[0][0];
  letras.forEach(([x0, x1], i) => {
    if (i > 0) x += x0 - letras[i - 1][1]; // mantém o vão entre as letras
    const w = (x1 - x0) * ESCALA_ALT[i];
    novas.push([x, x + w]);
    x += w;
  });
  const desvio = ((letras.at(-1)[1] - letras[0][0]) - (x - novas[0][0])) / 2;
  return (nx) => {
    const vx = (nx + 0.5) * vbW;
    let i = letras.findIndex(([, x1]) => vx <= x1 + 0.3);
    if (i < 0) i = letras.length - 1;
    const [x0, x1] = letras[i];
    const u = Math.min(1, Math.max(0, (vx - x0) / Math.max(0.001, x1 - x0)));
    const [n0, n1] = novas[i];
    return (n0 + u * (n1 - n0) + desvio) / vbW - 0.5;
  };
}

// cubic-bezier(.65,0,.35,1), a mesma curva do respiro da barra
function curva(t) {
  const x1 = 0.65, x2 = 0.35;
  const bx = (s) => 3 * x1 * s * (1 - s) ** 2 + 3 * x2 * s * s * (1 - s) + s ** 3;
  let lo = 0, hi = 1, s = t;
  for (let k = 0; k < 18; k++) { s = (lo + hi) / 2; if (bx(s) < t) lo = s; else hi = s; }
  return 3 * s * s * (1 - s) + s ** 3; // y1 = 0, y2 = 1
}

// Fase do respiro: lê a animação da barra para as duas marcas respirarem juntas.
function respiro(now) {
  const anim = document.querySelector('.nave-wordmark .nave__a')?.getAnimations?.()[0];
  const t = (anim && anim.currentTime != null ? Number(anim.currentTime) : now) + ADIANTA_MS;
  const c = ((t % RESPIRO_MS) + RESPIRO_MS) % RESPIRO_MS;
  const metade = RESPIRO_MS / 2;
  return c < metade ? curva(c / metade) : 1 - curva((c - metade) / metade);
}

function start() {
  if (!canvas || !logo || controller || reducedMotion.matches) return;
  const [, , vbW, vbH] = logo.getAttribute('viewBox').split(' ').map(Number);
  const metrics = getLogoMetrics();
  const icon = iconeSvg && {
    paths: [...iconeSvg.querySelectorAll('path')].map((p) => p.getAttribute('d')),
    viewBox: iconeSvg.getAttribute('viewBox').split(' ').slice(2).map(Number),
  };

  controller = initOzatiParticles(canvas, {
    paths: [...logo.querySelectorAll('path')].map((p) => p.getAttribute('d')),
    viewBox: [vbW, vbH],
    focus: [0.5, metrics.focusY],
    fill: innerWidth < 640 ? 0.9 : 0.78,
    getTargetRect: getLogoMetrics,
    shapes: icon ? [NOME, ICONE] : [NOME, 0],
    initialShape: NOME,
    autoSwitch: true,
    hold: HOLD_MS,
    interactive: true,
    pointerTarget: palco,
    colors: readPalette,
    icon,
    iconSize: () => titulo.getBoundingClientRect().height * 0.92,
    iconSpin: (Math.PI * 2) / 8000, // uma volta a cada 8 s, como o ícone da barra
    dust: 0, // nenhuma bolinha solta cruza os textos
    logoAlt: criaLogoAlt(vbW),
    breath: respiro,
    // Quantidade pelo tamanho do nome: no celular o nome é pequeno e 1.100 bolinhas viram mancha.
    count: (w, h, alvo) => Math.min(2400, Math.max(600, alvo?.width > 0 ? (alvo.width * alvo.height) / 90 : (w * h) / 600)),
    friction: 0.72, // com 0,82 (ozati.co) a volta ao nome passa do ponto e cruza a frase e o texto
  });
  if (controller) palco.classList.add('is-live');
}

// A preferência pode mudar com a página aberta: devolve o SVG sem manter um loop escondido.
reducedMotion.addEventListener('change', () => {
  if (!reducedMotion.matches) return start();
  controller?.destroy();
  controller = null;
  // Limpa o último quadro, senão as bolinhas paradas ficam embaixo do SVG.
  canvas?.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
  palco?.classList.remove('is-live');
});

// A fonte e o layout precisam estar prontos para medir o nome.
document.fonts.ready.then(() => {
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 200 });
  else setTimeout(start, 40);
});

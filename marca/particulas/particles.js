/**
 * particles.js (lib da OZATI) - Efeito procedural de partículas 3D com alta performance:
 * Esfera, coração e logo com espessura, perspectiva e resposta elástica ao ponteiro.
 * Máscaras em cache, limites de densidade e pausa fora da tela preservam o orçamento.
 *
 * Compartilhado com o glass-gl.js e hero.js da home.
 *
 * Cópia para a NAVE (ozati.co, commit 65b37e2). Mudanças: opções icon, iconSize, dust, iconSpin
 * (o ícone gira no plano, no mesmo ritmo do logo da barra), logoAlt e breath (o nome respira
 * A/E: cada ponto vai do x do SVG ao x alternativo conforme breath() devolve 0 a 1), friction e count.
 */

import { createParticleShapes } from './particle-shapes.js';
import { connectParticlePointer } from './particle-input.js';
export { placeDrawing } from './particle-shapes.js';

export function initOzatiParticles(canvas, options = {}) {
  if (!canvas) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const {
    text = 'ozati',
    fontFamily = 'Unbounded, "Arial Black", sans-serif',
    hold = 3800,
    autoSwitch = true,
    interactive = true,
    initialShape = 2,
    paths = null,
    viewBox = null,
    shapes = [2, 0], // Padrão: 2 = Nome OZATI, 0 = Esfera 3D
    focus = [0.5, 0.4],
    fill = 0.78,
    colors = null,
    getTargetRect = null,
    pointerTarget = canvas,
    icon = null,
    dust = 0.02,
    iconSpin = 0,
    iconSize = null,
    logoAlt = null,
    breath = null,
    count = null, // (W, H, alvo) => quantas bolinhas; sem isso, pela área da tela como na ozati.co
    friction: atrito = 0.82, // NAVE usa 0.72: quase sem passar do ponto, as bolinhas não cruzam os textos
  } = options;

  const readPalette = () => (colors ? colors() : { ink: '#ffffff', paper: '#000000' });
  let palette = readPalette();
  let onScreen = true;
  let fade = 1, fadeTarget = 1;
  let sweep = null;

  const nextShapeIndex = () => shapes[(shapes.indexOf(shape) + 1) % shapes.length];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0, H = 0, DPR = 1, R = 200, N = 0;
  let P = [];
  let bases = [[], [], []];
  let shape = initialShape;
  let transitionStart = performance.now();
  let auto = autoSwitch;
  let lastSwitch = performance.now();
  const pointer = interactive ? connectParticlePointer(canvas, pointerTarget) : null;
  const mouse = pointer?.state || { active: false };
  const shapeLibrary = createParticleShapes({ paths, viewBox, text, fontFamily, fill, focus, getTargetRect, icon, iconSize, dust, logoAlt });
  let animId = null;
  let isDestroyed = false;
  let lastFrame = performance.now();

  const rand = (a, b) => a + Math.random() * (b - a);

  function getBase(s) {
    if (bases[s] && bases[s].length === N) return bases[s];
    bases[s] = shapeLibrary.get(s, N, W, H, R);
    return bases[s] || bases[0];
  }

  function angles(s, t) {
    if (reduce) return [0, s === 0 ? 0.25 : 0];
    if (s === 0) return [t * 0.00045, 0.25]; // Rotação contínua da esfera 3D
    const clamp = (value) => Math.max(-1, Math.min(1, value));
    const yaw = mouse.active ? clamp((mouse.x - W * focus[0]) / (W * 0.4)) * 0.15 : 0;
    const pitch = mouse.active ? clamp((mouse.y - H * focus[1]) / Math.max(R, 1)) * -0.08 : 0;
    return [Math.sin(t * 0.00022) * 0.07 + yaw, Math.sin(t * 0.00017) * 0.035 + pitch];
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const target = getTargetRect?.();
    if (target?.focusY != null) focus[1] = target.focusY;
    R = target?.height > 0 ? target.height * 0.52 : Math.min(W, H * 0.8) * 0.28;

    // Número ideal de partículas: denso e super legível, adaptando 50% a 60% em telas mobile
    const isMobile = window.innerWidth < 768;
    const maxN = isMobile ? 1100 : 2400;
    const minN = isMobile ? 650 : 1200;
    const want = count ? Math.round(count(W, H, target)) : Math.round(Math.min(maxN, Math.max(minN, (W * H) / (isMobile ? 450 : 600))));

    if (want !== N || P.length === 0) {
      N = want;
      bases = [[], [], []];
      const initialBase = getBase(shape);
      P = [];
      for (let i = 0; i < N; i++) {
        const b = initialBase[i] || [0, 0, 0];
        // Inicia EXATAMENTE na posição de destino da forma inicial (sem espalhamento caótico)
        P.push({
          x: b[0],
          y: b[1],
          z: b[2],
          vx: 0,
          vy: 0,
          vz: 0,
          ph: Math.random() * 6.28,
          sz: rand(1.1, 2.1)
        });
      }
    } else {
      bases = [[], [], []];
    }

    // Fundo sólido garantido no primeiro desenho
    ctx.fillStyle = palette.paper;
    ctx.fillRect(0, 0, W, H);
  }

  // O ícone gira no desenho, não nos alvos: a forma fica rígida, sem as molas borrarem os raios.
  function spinAngle(now) {
    return shape === 1 && icon && iconSpin && !reduce ? (now - transitionStart) * iconSpin : 0;
  }

  function setShape(i, now = performance.now()) {
    if (i === shape && now - transitionStart < 350) return;
    // Ao sair do ícone, o giro atual passa para as posições, para não dar salto.
    const a = spinAngle(now);
    if (a) {
      const c = Math.cos(a), s = Math.sin(a);
      for (const p of P) {
        [p.x, p.y] = [p.x * c - p.y * s, p.x * s + p.y * c];
        [p.vx, p.vy] = [p.vx * c - p.vy * s, p.vx * s + p.vy * c];
      }
    }
    shape = i;
    transitionStart = now;
    lastSwitch = now;
  }

  const BINS = 6;
  const bins = Array.from({ length: BINS }, () => []);

  function frame(now) {
    if (isDestroyed) return;
    if (!onScreen || document.hidden) {
      animId = null;
      return;
    }

    // Alternância automática contínua entre as formas configuradas (ex: Nome -> Esfera -> Nome...)
    if (auto && now - lastSwitch > hold) {
      setShape(nextShapeIndex(), now);
    }
    // Normaliza a resposta física pela duração do quadro, com um teto após pausas.
    const step = Math.min(1.5, Math.max(0.25, (now - lastFrame) / (1000 / 60)));
    lastFrame = now;

    ctx.globalCompositeOperation = 'source-over';
    // O rastro sutil das partículas: cobre parcialmente o quadro anterior
    ctx.globalAlpha = reduce ? 1 : 0.65;
    ctx.fillStyle = palette.paper;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;

    fade += (fadeTarget - fade) * (reduce ? 1 : 0.04);
    if (fadeTarget === 0 && fade < 0.005) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = palette.paper;
      ctx.fillRect(0, 0, W, H);
      animId = requestAnimationFrame(frame);
      return;
    }

    const [ry, rx] = angles(shape, now);
    const cyR = Math.cos(ry), syR = Math.sin(ry);
    const cxR = Math.cos(rx), sxR = Math.sin(rx);
    const base = getBase(shape);
    const F = Math.max(W, H) * 1.5;
    const cx = W * focus[0], cy = H * focus[1];
    const isSphere = shape === 0;
    const spinA = spinAngle(now);
    const spinC = Math.cos(spinA), spinS = Math.sin(spinA);
    const mix = shape === 2 && breath && !reduce ? breath(now) : 0;
    const friction = Math.pow(atrito, step);
    const pointerRadius = Math.min(95, Math.max(52, W * 0.09));

    for (const b of bins) b.length = 0;

    for (let i = 0; i < N; i++) {
      const p = P[i];
      let b = base[i] || [0, 0, 0];
      if (mix && b.length > 3) b = [b[0] + (b[3] - b[0]) * mix, b[1], b[2]];
      // O logo usa a mesma projeção 3D da esfera, com uma inclinação bem menor.
      const x = b[0] * cyR + b[2] * syR;
      let z = -b[0] * syR + b[2] * cyR;
      const y = b[1] * cxR - z * sxR;
      z = b[1] * sxR + z * cxR;
      const jitter = reduce ? 0 : isSphere ? 0.5 : 0.35;
      const tx = x + Math.sin(now * 0.002 + p.ph) * jitter;
      const ty = y + Math.cos(now * 0.0017 + p.ph) * jitter;
      const tz = z;

      // Física de mola fluida e suave (sem explosão ou congelamento de thread)
      const ease = 0.055 + (p.ph % 0.02);
      p.vx = (p.vx + (tx - p.x) * ease * step) * friction;
      p.vy = (p.vy + (ty - p.y) * ease * step) * friction;
      p.vz = (p.vz + (tz - p.z) * ease * step) * friction;

      p.x += p.vx * step;
      p.y += p.vy * step;
      p.z += p.vz * step;

      const s = F / (F + p.z);
      const sx = cx + (p.x * spinC - p.y * spinS) * s;
      const sy = cy + (p.x * spinS + p.y * spinC) * s;

      // Interação natural com o ponteiro do mouse / toque
      if (interactive && mouse.active) {
        const dx = sx - mouse.x;
        const dy = sy - mouse.y;
        const d2 = dx * dx + dy * dy;
        const rr = pointerRadius * pointerRadius;
        if (d2 < rr && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const push = (1 - d / pointerRadius) * 7;
          // Empurrão volta para o espaço sem giro (no nome spinC = 1, spinS = 0).
          p.vx += ((dx * spinC + dy * spinS) / d) * push * step;
          p.vy += ((dy * spinC - dx * spinS) / d) * push * step;
        }
      }

      const depth = Math.min(1, Math.max(0, 0.5 - p.z / (R * 2.4)));
      const a = 0.22 + depth * 0.78;
      const bi = Math.min(BINS - 1, (a * BINS) | 0);
      let size = p.sz * s;

      if (sweep) {
        const along = sx + (sy - sweep.cy) * 0.25;
        const keep = Math.min(1, Math.max(0, (along - (sweep.x - sweep.soft)) / sweep.soft));
        if (keep <= 0.01) continue;
        const d = (along - sweep.x + sweep.soft * 0.5) / (sweep.soft * 0.35);
        size *= 1 + 1.4 * Math.exp(-d * d);
        const faded = Math.min(BINS - 1, ((a * keep) * BINS) | 0);
        bins[faded].push(sx, sy, size);
        continue;
      }
      bins[bi].push(sx, sy, size);
    }

    // Círculos em lotes por profundidade mantêm o desenho sem uma pintura por ponto.
    ctx.fillStyle = palette.ink;
    for (let b = 0; b < BINS; b++) {
      const arr = bins[b];
      if (!arr.length) continue;
      ctx.globalAlpha = ((b + 1) / BINS) * fade;
      ctx.beginPath();
      for (let k = 0; k < arr.length; k += 3) {
        const z = arr[k + 2];
        const radius = z * 0.6;
        ctx.moveTo(arr[k] + radius, arr[k + 1]);
        ctx.arc(arr[k], arr[k + 1], radius, 0, Math.PI * 2);
      }
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    animId = requestAnimationFrame(frame);
  }

  let resizeTimer;
  const onResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 100);
  };
  window.addEventListener('resize', onResize);

  // Inicialização imediata
  resize();
  animId = requestAnimationFrame(frame);

  // Pausa automática quando fora do viewport (economiza 100% de CPU ao rolar)
  const visibility = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && !document.hidden && !animId && !isDestroyed) animId = requestAnimationFrame(frame);
  });
  visibility.observe(canvas);
  const resume = () => {
    if (!document.hidden && onScreen && !animId && !isDestroyed) {
      lastSwitch = performance.now();
      animId = requestAnimationFrame(frame);
    }
  };
  document.addEventListener('visibilitychange', resume);

  return {
    setShape(index) {
      setShape(index, performance.now());
    },
    nextShape() {
      setShape(nextShapeIndex(), performance.now());
    },
    refreshColors() {
      palette = readPalette();
    },
    setFade(value) {
      fadeTarget = value;
    },
    setSweep(value) {
      sweep = value;
    },
    getShape() {
      return shape;
    },
    setAuto(val) {
      auto = Boolean(val);
      lastSwitch = performance.now();
    },
    toggleAuto() {
      auto = !auto;
      lastSwitch = performance.now();
      return auto;
    },
    resize,
    destroy() {
      isDestroyed = true;
      if (animId) cancelAnimationFrame(animId);
      pointer?.destroy();
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', resume);
      visibility.disconnect();
    }
  };
}

// Cópia da lib da ozati.co (public/assets/lib, commit 65b37e2) para a NAVE. Mudanças: a forma 1
// pode ser um segundo desenho SVG (o ícone da NAVE, tamanho por iconSize), a poeira solta é
// configurável (dust) e o nome guarda um segundo x por ponto (logoAlt) para respirar como a fonte.
// Geometria das bolinhas da OZATI, compartilhada entre a home e o palco de marca.
// A máscara usa o SVG oficial; as formas são calculadas uma vez por tamanho.
// Onde um desenho (viewBox) fica na tela: largura até fill, altura até 36%, centrado no foco.
export function placeDrawing(width, height, viewBox, fill, focus, targetWidth, targetHeight) {
  if (targetWidth && targetWidth > 0) {
    const scale = targetWidth / viewBox[0];
    const w = targetWidth;
    const h = targetHeight || (targetWidth * viewBox[1]) / viewBox[0];
    return { scale, w, h, x: width * focus[0] - w / 2, y: height * focus[1] - h / 2 };
  }
  const scale = Math.min((width * fill) / viewBox[0], (height * 0.36) / viewBox[1]);
  const w = viewBox[0] * scale;
  const h = viewBox[1] * scale;
  return { scale, w, h, x: width * focus[0] - w / 2, y: height * focus[1] - h / 2 };
}


export function createParticleShapes(options) {
  const { paths, viewBox, text, fontFamily, fill, focus, getTargetRect, icon = null, iconSize = null, dust = 0.02, logoAlt = null } = options;
  let W = 0, H = 0, R = 1;
  const rand = (min, max) => min + Math.random() * (max - min);
  // A máscara em resolução reduzida fica em cache; não é refeita a cada quadro.
  let cachedNormLogo = null;
  function getNormalizedLogoPoints() {
    if (cachedNormLogo) return cachedNormLogo;
    if (!paths || !viewBox) return null;

    const vbW = viewBox[0];
    const vbH = viewBox[1];
    // NAVE: o viewBox do nome é pequeno (70 x 12); amostra sempre a 700 px de largura.
    const sw = Math.max(700, Math.min(1400, vbW));
    const sh = Math.max(1, Math.round(sw * (vbH / vbW)));

    const off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    const o = off.getContext('2d', { willReadFrequently: true });
    if (!o) return null;

    o.fillStyle = '#ffffff';
    const scale = sw / vbW;
    o.scale(scale, scale);
    for (const d of paths) {
      o.fill(new Path2D(d));
    }

    const data = o.getImageData(0, 0, sw, sh).data;
    const cand = [];
    const step = 2; // densidade alta e precisa
    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        if (data[(y * sw + x) * 4 + 3] > 128) {
          cand.push([(x / sw) - 0.5, (y / sh) - 0.5]);
        }
      }
    }
    cachedNormLogo = cand;
    return cand;
  }

  // Fallback para texto puro (caso não haja paths SVG)
  let cachedNormText = null;
  function getNormalizedTextPoints() {
    if (cachedNormText) return cachedNormText;
    const sw = 650;
    const sh = 200;
    const off = document.createElement('canvas');
    off.width = sw;
    off.height = sh;
    const o = off.getContext('2d', { willReadFrequently: true });
    if (!o) return null;

    o.fillStyle = '#ffffff';
    let fs = 120;
    o.font = `800 ${fs}px ${fontFamily}`;
    const mw = o.measureText(text).width;
    fs = Math.min(fs * (sw * 0.85) / mw, sh * 0.7);
    o.font = `800 ${fs}px ${fontFamily}`;
    o.textAlign = 'center';
    o.textBaseline = 'middle';
    o.fillText(text, sw * 0.5, sh * 0.5);

    const data = o.getImageData(0, 0, sw, sh).data;
    const cand = [];
    const step = 2;
    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        if (data[(y * sw + x) * 4 + 3] > 128) {
          cand.push([(x / sw) - 0.5, (y / sh) - 0.5]);
        }
      }
    }
    cachedNormText = cand;
    return cand;
  }

  function textPts(n) {
    const cand = (paths && viewBox)
      ? getNormalizedLogoPoints()
      : getNormalizedTextPoints();

    const ow = Math.max(1, Math.round(W));
    const oh = Math.max(1, Math.round(H));
    let place;
    if (typeof getTargetRect === 'function') {
      const rect = getTargetRect();
      if (rect && rect.width > 0) {
        place = placeDrawing(ow, oh, viewBox || [650, 200], fill, [0.5, rect.focusY ?? focus[1]], rect.width, rect.height);
      }
    }
    if (!place) {
      place = placeDrawing(ow, oh, viewBox || [650, 200], fill, focus);
    }
    const out = [];
    // O nome tem espessura em unidades do próprio SVG, para manter o volume no mobile.
    const depth = Math.min(32, place.h * 0.16);

    for (let i = 0; i < n; i++) {
      // Fração sutil (~2%) de poeira ambiente no palco
      if (i > n * (1 - dust)) {
        out.push([
          rand(-W * 0.46, W * 0.46),
          rand(-H * 0.42, H * 0.42),
          rand(-R * 0.8, R * 0.8)
        ]);
        continue;
      }
      const c = cand && cand.length > 0 ? cand[Math.min(cand.length - 1, Math.floor(i * cand.length / (n * (1 - dust))))] : [0, 0];
      const jx = rand(-1.2, 1.2);
      const pt = [c[0] * place.w + jx, c[1] * place.h + rand(-1.2, 1.2), rand(-1, 1) * depth];
      // Segunda posição do mesmo ponto (A estreito, E largo); o motor mistura as duas.
      if (logoAlt) pt.push(logoAlt(c[0]) * place.w + jx);
      out.push(pt);
    }
    return out;
  }

  function sphere(n) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const u = Math.random() * 2 - 1;
      const th = Math.random() * Math.PI * 2;
      const s = Math.sqrt(Math.max(0, 1 - u * u));
      const inner = Math.random() < 0.1;
      const r = R * (inner ? Math.cbrt(Math.random()) * 0.92 : 1 + rand(-0.02, 0.02));
      out.push([r * s * Math.cos(th), r * u, r * s * Math.sin(th)]);
    }
    return out;
  }

  function heart(n) {
    const out = [];
    const k = (R * 1.12) / 16;
    const cy = -1.5;
    for (let i = 0; i < n; i++) {
      const t = Math.random() * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const r = Math.random() < 0.82 ? 0.3 + 0.7 * Math.pow(Math.random(), 0.35) : Math.sqrt(Math.random());
      const x = hx * r;
      const y = cy + (hy - cy) * r;
      const depth = Math.sqrt(Math.max(0, 1 - r * r)) * 6.5 * (Math.random() < 0.5 ? -1 : 1) * Math.random();
      out.push([x * k, -(y + 2) * k, depth * k]);
    }
    return out;
  }


  // Forma 1 da NAVE: o ícone desenhado em bolinhas, do tamanho da esfera, com um pouco de volume.
  let cachedNormIcon = null;
  let cachedIconEdge = null;
  function iconPts(n) {
    if (!cachedNormIcon) {
      const [vw, vh] = icon.viewBox;
      const sw = 360, sh = Math.max(1, Math.round(sw * vh / vw));
      const off = document.createElement('canvas');
      off.width = sw; off.height = sh;
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return sphere(n);
      o.fillStyle = '#ffffff';
      o.scale(sw / vw, sh / vh);
      for (const d of icon.paths) o.fill(new Path2D(d));
      const data = o.getImageData(0, 0, sw, sh).data;
      const tem = (x, y) => x >= 0 && y >= 0 && x < sw && y < sh && data[(y * sw + x) * 4 + 3] > 128;
      cachedNormIcon = [];
      cachedIconEdge = [];
      for (let y = 0; y < sh; y += 2) for (let x = 0; x < sw; x += 2) {
        if (!tem(x, y)) continue;
        const pt = [(x / sw) - 0.5, (y / sh) - 0.5];
        cachedNormIcon.push(pt);
        // Borda: as pontas dos raios é que fazem o ícone ser lido.
        if (!tem(x - 3, y) || !tem(x + 3, y) || !tem(x, y - 3) || !tem(x, y + 3)) cachedIconEdge.push(pt);
      }
    }
    const cand = cachedNormIcon;
    const edge = cachedIconEdge.length ? cachedIconEdge : cand;
    if (!cand.length) return sphere(n);
    const size = (iconSize && iconSize()) || R * 2.1;
    const depth = Math.min(26, size * 0.08);
    // O ícone é pequeno perto do nome: várias bolinhas dividem o mesmo ponto para a densidade
    // na tela não virar uma mancha (cerca de uma bolinha a cada 18 px²) e os raios lerem.
    const grade = Math.ceil(360 / 2) * Math.ceil(360 * icon.viewBox[1] / icon.viewBox[0] / 2);
    const tinta = (cand.length / grade) * size * size;
    const unicos = Math.max(1, Math.min(n, Math.round(tinta / 18)));
    const alvos = [];
    for (let k = 0; k < unicos; k++) {
      const lista = k % 2 ? edge : cand; // metade na borda, metade no miolo
      const c = lista[Math.floor(Math.random() * lista.length)];
      alvos.push([c[0] * size, c[1] * size, rand(-1, 1) * depth]);
    }
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = alvos[i % unicos];
      out.push([a[0] + rand(-0.5, 0.5), a[1] + rand(-0.5, 0.5), a[2]]);
    }
    return out;
  }

  return {
    get(shape, count, width, height, radius) {
      W = width; H = height; R = radius;
      return shape === 0 ? sphere(count) : shape === 1 ? (icon ? iconPts(count) : heart(count)) : textPts(count);
    },
  };
}

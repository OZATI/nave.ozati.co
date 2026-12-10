
(() => {
  const html = document.documentElement;
  let nativa = false;
  try { nativa = new URLSearchParams(location.search).get("rolagem") === "nativa"; } catch (e) {}
  if (nativa || html.dataset.rolagem === "nativa" || !window.requestAnimationFrame) return;
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");

  // Ajustes. freio: segundos até chegar perto do alvo (maior = mais "gelo");
  // ganho: quanto cada giro anda; teto: máximo por giro (px); folga: máximo à frente da tela (px).
  // (desliza e assenta sem arrasto), cada giro anda um pouco mais que o nativo e giros seguidos somam.
  // Antes: NORMAL { 0.3, 0.8, 140, 520 } e LENTA { 0.6, 0.45, 90, 220 }.
  const NORMAL = { freio: 0.16, ganho: 1.15, teto: 240, folga: 1600 };
  // O atributo data-rolagem="lenta" fica no HTML: para voltar a frear ali, troque só estes números.
  const LENTA = { ...NORMAL };

  let alvo = scrollY, atual = scrollY, antes = 0, quadro = 0, escrito = -1;
  const maximo = () => Math.max(0, html.scrollHeight - innerHeight);

  // 0 = longe dos trechos lentos; 1 = um trecho lento passa pelo meio da tela. Entre os dois, mistura.
  function peso() {
    let k = 0;
    const meio = innerHeight / 2;
    for (const el of document.querySelectorAll('[data-rolagem="lenta"]')) {
      const r = el.getBoundingClientRect();
      const d = meio < r.top ? r.top - meio : meio > r.bottom ? meio - r.bottom : 0;
      k = Math.max(k, 1 - Math.min(1, d / (innerHeight * 0.4)));
    }
    return k;
  }
  function ajuste() {
    const k = peso(), m = {};
    for (const c in NORMAL) m[c] = NORMAL[c] + (LENTA[c] - NORMAL[c]) * k;
    return m;
  }

  // A roda é de outro elemento se ele rola sozinho e ainda tem para onde ir nesse sentido.
  function dentroDeOutro(el, dy) {
    for (; el && el.nodeType === 1 && el !== document.body && el !== html; el = el.parentElement) {
      if (el.dataset?.rolagem === "nativa") return true;
      const s = getComputedStyle(el);
      if (!/(auto|scroll|overlay)/.test(s.overflowY) || el.scrollHeight <= el.clientHeight + 1) continue;
      if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
      if (s.overscrollBehaviorY === "contain" || s.overscrollBehaviorY === "none") return true;
    }
    return false;
  }
  const travada = () => getComputedStyle(html).overflowY === "hidden" || getComputedStyle(document.body).overflowY === "hidden";

  function passo(agora) {
    const dt = Math.min(0.05, Math.max(0, (agora - antes) / 1000));
    antes = agora;
    atual += (alvo - atual) * (1 - Math.exp(-dt / ajuste().freio));
    if (Math.abs(alvo - atual) < 0.4) atual = alvo;
    scrollTo({ top: atual, behavior: "instant" });
    escrito = scrollY;
    quadro = atual === alvo ? 0 : requestAnimationFrame(passo);
  }

  addEventListener("wheel", (e) => {
    if (semMovimento.matches || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return; // Shift + roda é rolagem lateral
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // gesto lateral: trilhos e carrosséis
    let dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
    if (!dy || dentroDeOutro(e.target, dy) || travada()) return;
    e.preventDefault();
    if (!quadro) { alvo = atual = scrollY; antes = performance.now(); } // parte de onde a página está
    const m = ajuste();
    dy = Math.sign(dy) * Math.min(Math.abs(dy), m.teto) * m.ganho;
    alvo = Math.min(maximo(), Math.max(0, alvo + dy));
    alvo = Math.min(atual + m.folga, Math.max(atual - m.folga, alvo));
    quadro ||= requestAnimationFrame(passo);
  }, { passive: false });

  // Clique, tecla ou toque no meio do deslize (barra, link, teclado): a pessoa manda, o deslize para.
  const parar = () => { if (quadro) { cancelAnimationFrame(quadro); quadro = 0; } alvo = atual = scrollY; };
  for (const t of ["pointerdown", "keydown", "touchstart"]) addEventListener(t, parar, { passive: true });
  // A página mudou de altura no meio do deslize (imagem, mural, tripulante carregando) e o navegador
  // segurou a posição: o deslize acompanha o salto em vez de brigar com ele.
  addEventListener("scroll", () => {
    if (!quadro) { alvo = atual = scrollY; return; }
    const salto = scrollY - escrito;
    if (Math.abs(salto) > 3) { atual += salto; alvo = Math.min(maximo(), Math.max(0, alvo + salto)); escrito = scrollY; }
  }, { passive: true });
  addEventListener("resize", () => { alvo = Math.min(alvo, maximo()); }, { passive: true });
})();

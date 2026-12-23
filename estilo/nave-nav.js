
(() => {
  const header = document.querySelector(".site-header");
  const nav = header?.querySelector(".site-nav");
  if (!nav) return;
  nav.addEventListener("beforetoggle", (e) => {
    if (e.newState !== "open") return;
    const fim = header.querySelector(".site-bar").getBoundingClientRect().bottom;
    header.style.setProperty("--barra-fim", `${Math.round(fim)}px`);
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.matches(":popover-open")) nav.hidePopover();
  });

  // Página atual: Início só na própria home; os outros valem para a seção inteira (agentes/…, livros/…, blog/…)
  const limpa = (p) => p.replace(/index\.html$/, "");
  const aqui = limpa(location.pathname);
  for (const a of nav.querySelectorAll(".site-menu > li > a")) {
    if (a.hasAttribute("aria-current")) continue;
    const alvo = limpa(new URL(a.href, location.href).pathname);
    const atual = a.dataset.nav === "inicio" ? aqui === alvo : aqui.startsWith(alvo);
    if (atual) a.setAttribute("aria-current", "page");
  }

  // Painéis do menu (Agentes; Skills e Livros desde 12/12): cada item com .nv-tem-painel tem a sua seta e o seu painel.
  // Abrir um fecha os outros.
  const itens = [...nav.querySelectorAll(".nv-tem-painel")].map((item) => ({
    item, botao: item.querySelector(".nv-abre"), painel: item.querySelector(".nv-painel"),
  })).filter((p) => p.botao && p.painel);
  const abrir = (p, sim) => {
    p.item.classList.toggle("is-aberto", sim);
    p.botao.setAttribute("aria-expanded", String(sim));
  };
  for (const p of itens) {
    const { item, botao, painel } = p;
    botao.hidden = false;
    botao.addEventListener("click", () => {
      const sim = !item.classList.contains("is-aberto");
      for (const outro of itens) if (outro !== p) { abrir(outro, false); outro.item.classList.remove("is-fechado"); }
      item.classList.remove("is-fechado");
      abrir(p, sim);
      if (sim) (painel.querySelector(".nv-col-item.is-ativo > .nv-col") || painel.querySelector("a"))?.focus();
    });
    item.addEventListener("pointerleave", () => item.classList.remove("is-fechado"));
    // o mouse em outro item fecha o painel que a seta deixou aberto (nunca dois painéis na tela)
    item.addEventListener("pointerenter", () => { for (const outro of itens) if (outro !== p) abrir(outro, false); });
    item.addEventListener("focusout", (e) => {
      if (!item.contains(e.relatedTarget)) { abrir(p, false); item.classList.remove("is-fechado"); }
    });
    // A coluna apontada por último fica ativa (painel de Agentes)
    for (const col of painel.querySelectorAll(".nv-col-item")) {
      const marcar = () => {
        for (const outro of painel.querySelectorAll(".nv-col-item.is-ativo")) outro.classList.remove("is-ativo");
        col.classList.add("is-ativo");
      };
      col.addEventListener("pointerenter", marcar);
      col.addEventListener("focusin", marcar);
    }
  }
  if (!itens.length) return;
  // Esc fecha (também o painel aberto pelo mouse, até o mouse sair do item)
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    for (const p of itens) {
      if (!(p.item.classList.contains("is-aberto") || p.item.matches(":hover"))) continue;
      const dentro = p.painel.contains(document.activeElement);
      abrir(p, false);
      p.item.classList.add("is-fechado");
      if (dentro) p.botao.focus();
    }
  });
  document.addEventListener("pointerdown", (e) => {
    for (const p of itens) if (p.item.classList.contains("is-aberto") && !p.item.contains(e.target)) abrir(p, false);
  });
})();


(() => {
  if (!("IntersectionObserver" in window)) return;
  const html = document.documentElement;
  const ENTRADA = ".reveal, .reveal-group, .lv-apoio-faixa";

  // 2. contínuas: alvo fora da tela (ou sem tamanho) pausa; voltou, anda
  const vistos = new WeakSet();
  const fora = new IntersectionObserver((itens) => {
    for (const e of itens) {
      const r = e.boundingClientRect;
      e.target.classList.toggle("is-fora", !e.isIntersecting || (!r.width && !r.height));
    }
  });
  const vigiar = (el) => {
    if (!el || el.nodeType !== 1 || vistos.has(el)) return;
    vistos.add(el);
    fora.observe(el);
  };
  const continua = (a) => a.effect?.getTiming?.().iterations === Infinity;
  // as que já rodam: varridas quando o navegador folga (na hora, getAnimations recalculava o estilo da página inteira)
  const varrer = () => { for (const a of document.getAnimations?.() || []) if (continua(a)) vigiar(a.effect.target); };
  window.requestIdleCallback ? requestIdleCallback(varrer, { timeout: 3000 }) : setTimeout(varrer, 1500);
  // as que começam depois entram na vigia sem ler estilo (ler forçava o navegador a recalcular a página no meio da
  // carga). Uma animação curta vigiada não faz mal: fora da tela ela só pausaria. As entradas ficam de fora.
  document.addEventListener("animationstart", (e) => {
    const el = e.target;
    if (!vistos.has(el) && !el.closest(ENTRADA)) vigiar(el);
  });

  // 1. entrada uma vez
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const blocos = [...document.querySelectorAll(ENTRADA)];
  if (!blocos.length) return;
  // Sem medir na mão: o primeiro aviso da vigia (depois do primeiro desenho) diz o que já está na tela; isso aparece
  // pronto e só então a página passa a esconder o resto até ele chegar (nada pisca, nada força layout).
  let primeiro = true;
  const entrar = new IntersectionObserver((itens) => {
    for (const e of itens) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-visto");
      if (!primeiro) e.target.classList.add("is-entra");
      entrar.unobserve(e.target);
    }
    if (primeiro) { primeiro = false; html.classList.add("js-entrada"); }
  }, { rootMargin: "0px 0px -8% 0px" });
  for (const el of blocos) entrar.observe(el);
})();

// Barra mais rápida (12/12): a cápsula liga a partir de 8 px de rolagem, não 24 (referência openpanel.dev, ~10 px).
// O lib-ozati/nav.js (só leitura) ainda usa 24 e troca a classe no quadro dele; o observador desfaz a troca logo
// depois, antes de desenhar, então não pisca e não depende da ordem dos scripts.
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const acerta = () => {
    const slim = window.scrollY > 8;
    if (header.classList.contains("slim") !== slim) header.classList.toggle("slim", slim);
  };
  acerta();
  addEventListener("scroll", acerta, { passive: true });
  new MutationObserver(acerta).observe(header, { attributes: true, attributeFilter: ["class"] });
})();

/* Sacolinha no topo (22/12): conta os itens guardados em nave_sacolinha (localStorage, formato em nave-sacolinha.js)
   e mostra o botão quando há algo nela ou quando a página tem o que adicionar. Sem JS o botão fica escondido.
   O número vai no atributo data-n, nunca como texto: a troca de idioma compara os textos do topo. */
(() => {
  const botoes = document.querySelectorAll("[data-sac-topo]");
  if (!botoes.length) return;
  const mostrar = () => {
    let n = 0;
    try { n = JSON.parse(localStorage.getItem("nave_sacolinha") || "null")?.itens?.length || 0; } catch (_) {}
    if (window.naveSacolinha) n = window.naveSacolinha.itens().length;
    const aqui = !!document.querySelector("[data-sac-item]");
    for (const b of botoes) {
      b.querySelector("[data-n]").dataset.n = n;
      b.hidden = !n && !aqui;
    }
  };
  mostrar();
  document.addEventListener("nave:sacolinha", mostrar);
  addEventListener("storage", (e) => { if (!e.key || e.key === "nave_sacolinha") mostrar(); });
  addEventListener("pageshow", (e) => { if (e.persisted) mostrar(); });
})();

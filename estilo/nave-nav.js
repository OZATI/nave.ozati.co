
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

  // Painel de Agentes
  const item = nav.querySelector(".nv-tem-painel");
  const botao = item?.querySelector(".nv-abre");
  const painel = item?.querySelector(".nv-painel");
  if (!item || !botao || !painel) return;
  botao.hidden = false;
  const abrir = (sim) => {
    item.classList.toggle("is-aberto", sim);
    botao.setAttribute("aria-expanded", String(sim));
  };
  botao.addEventListener("click", () => {
    const sim = !item.classList.contains("is-aberto");
    item.classList.remove("is-fechado");
    abrir(sim);
    if (sim) (painel.querySelector(".nv-col-item.is-ativo > .nv-col") || painel.querySelector(".nv-col"))?.focus();
  });
  // Esc fecha (também o painel aberto pelo mouse, até o mouse sair do item)
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !(item.classList.contains("is-aberto") || item.matches(":hover"))) return;
    const dentro = painel.contains(document.activeElement);
    abrir(false);
    item.classList.add("is-fechado");
    if (dentro) botao.focus();
  });
  item.addEventListener("pointerleave", () => item.classList.remove("is-fechado"));
  item.addEventListener("focusout", (e) => {
    if (!item.contains(e.relatedTarget)) { abrir(false); item.classList.remove("is-fechado"); }
  });
  document.addEventListener("pointerdown", (e) => {
    if (item.classList.contains("is-aberto") && !item.contains(e.target)) abrir(false);
  });
  // A coluna apontada por último fica ativa
  for (const col of painel.querySelectorAll(".nv-col-item")) {
    const marcar = () => {
      for (const outro of painel.querySelectorAll(".nv-col-item.is-ativo")) outro.classList.remove("is-ativo");
      col.classList.add("is-ativo");
    };
    col.addEventListener("pointerenter", marcar);
    col.addEventListener("focusin", marcar);
  }
})();

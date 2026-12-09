/* Barra do topo da NAVE: o mesmo comportamento do nav.js da ozati.co.
   Passou de 24 px de rolagem, a barra ganha .slim e vira cápsula de vidro; voltou ao topo, ela abre de novo.
   No celular, o painel do menu nasce logo abaixo da barra e fecha ao escolher uma seção.
   Sem JS: a barra fica no estado do topo e o menu continua abrindo (popover nativo). */
(() => {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const nav = header.querySelector(".site-nav");

  let agendado = false;
  function atualizar() {
    header.classList.toggle("slim", window.scrollY > 24);
    agendado = false;
  }
  atualizar();
  addEventListener("scroll", () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(atualizar);
  }, { passive: true });

  if (!nav) return;
  nav.addEventListener("beforetoggle", (e) => {
    if (e.newState !== "open") return;
    const fim = header.querySelector(".site-bar").getBoundingClientRect().bottom;
    header.style.setProperty("--barra-fim", `${Math.round(fim)}px`);
  });
  // Escolheu uma seção: fecha o painel para mostrar o destino
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a") && nav.matches(":popover-open")) nav.hidePopover();
  });
})();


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
})();

/* Seletor de idioma: melhora o <details> (que já funciona sem JS).
   Setas, Home/End e Esc no teclado; fecha ao clicar fora ou sair com Tab;
   um aberto por vez; a lista não sai da tela no celular. */
(() => {
  const todos = [...document.querySelectorAll("details[data-seletor-idioma]")];
  if (!todos.length) return;

  const margem = 12;
  function ajustar(lista) {
    lista.style.translate = "";
    lista.style.maxHeight = "";
    const largura = document.documentElement.clientWidth; // sem a barra de rolagem
    lista.style.animation = "none"; // mede o tamanho final, não o quadro da animação
    const r = lista.getBoundingClientRect();
    lista.style.animation = "";
    let dx = 0;
    if (r.left < margem) dx = margem - r.left;
    else if (r.right > largura - margem) dx = largura - margem - r.right;
    if (dx) lista.style.translate = `${Math.round(dx)}px 0`;
    // altura: cabe no espaço que sobra até a borda da tela; o resto rola dentro da lista
    const cima = lista.closest('[data-abre="cima"]');
    // abrindo para cima, a lista para abaixo da barra fixa do topo (não entra por baixo dela)
    const barra = cima && document.querySelector(".site-header .site-bar");
    const teto = barra ? Math.max(0, barra.getBoundingClientRect().bottom) : 0;
    const espaco = cima ? r.bottom - teto - margem : innerHeight - margem - r.top;
    if (lista.scrollHeight > espaco) lista.style.maxHeight = `${Math.max(176, Math.floor(espaco))}px`;
  }

  for (const d of todos) {
    const resumo = d.querySelector("summary");
    const lista = d.querySelector(".si-lista");
    const links = () => [...lista.querySelectorAll("a")];
    const focar = (i) => { const l = links(); l[(i + l.length) % l.length]?.focus(); };

    d.addEventListener("toggle", () => {
      if (d.open) { for (const o of todos) if (o !== d) o.open = false; ajustar(lista); }
      else { lista.style.translate = ""; lista.style.maxHeight = ""; }
    });

    resumo.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      d.open = true;
      const l = links();
      if (e.key === "ArrowUp") return focar(l.length - 1);
      const atual = l.findIndex((a) => a.hasAttribute("aria-current"));
      focar(atual >= 0 ? atual : 0);
    });

    lista.addEventListener("keydown", (e) => {
      const i = links().indexOf(document.activeElement);
      const mapa = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 };
      if (!(e.key in mapa)) return;
      e.preventDefault();
      focar(mapa[e.key]);
    });

    d.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && d.open) { d.open = false; resumo.focus(); }
    });
    d.addEventListener("focusout", (e) => {
      if (d.open && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false;
    });
  }

  document.addEventListener("click", (e) => {
    for (const d of todos) if (d.open && !d.contains(e.target)) d.open = false;
  });
  addEventListener("resize", () => {
    for (const d of todos) if (d.open) ajustar(d.querySelector(".si-lista"));
  });
})();

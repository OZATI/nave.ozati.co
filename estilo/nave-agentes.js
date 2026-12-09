/* NAVE · Mapa da tripulação e página de cada astronauta: busca, índice da página, capa do livro e botão "Copiar prompt".
   Sem este script a página funciona igual: tudo aparece e o prompt fica visível para copiar à mão. */
(() => {
  const busca = document.querySelector("[data-ag-busca]");
  const campo = busca && busca.querySelector("input");
  const nada = document.querySelector("[data-ag-nada]");
  const conta = document.querySelector("[data-ag-conta]");
  const contaInicial = conta && conta.textContent;
  if (campo) {
    busca.hidden = false;
    const cards = [...document.querySelectorAll(".ag[data-busca]")];
    const sem = (t) => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const textos = cards.map((c) => sem(c.dataset.busca));
    const filtrar = () => {
      const termos = sem(campo.value).trim().split(/\s+/).filter(Boolean);
      let achados = 0;
      cards.forEach((c, i) => {
        const ok = termos.every((t) => textos[i].includes(t));
        c.hidden = !ok;
        achados += ok;
      });
      for (const col of document.querySelectorAll(".ag-col")) col.hidden = !col.querySelector(".ag:not([hidden])");
      if (nada) nada.hidden = achados > 0;
      if (conta) conta.textContent = termos.length ? conta.dataset.modelo.replace("{n}", achados).replace("{t}", cards.length) : contaInicial;
    };
    campo.addEventListener("input", filtrar);
  }

  // Índice do trilho lateral (só aparece em tela larga): marca a parte da página que está na tela.
  const links = [...document.querySelectorAll(".ag-indice a[href^='#']")];
  const alvos = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (alvos.length && "IntersectionObserver" in window) {
    const vistos = new Set();
    const marcar = () => {
      const atual = alvos.find((el) => vistos.has(el));
      links.forEach((a) => (a.hash === "#" + (atual && atual.id) ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    };
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) e.isIntersecting ? vistos.add(e.target) : vistos.delete(e.target);
      marcar();
    }, { rootMargin: "-25% 0px -55% 0px" });
    alvos.forEach((el) => io.observe(el));
  }

  // Capa do livro: o clique abre a capa grande numa janela. Sem JS (ou sem <dialog>), o link abre a imagem.
  for (const a of document.querySelectorAll("[data-capa]")) {
    const janela = document.getElementById(a.dataset.capa);
    if (!janela || typeof janela.showModal !== "function") continue;
    a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; // nova aba continua funcionando
      e.preventDefault();
      janela.showModal();
    });
    janela.addEventListener("click", (e) => { // clique fora da janela fecha
      const r = janela.getBoundingClientRect();
      if (e.target === janela && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) janela.close();
    });
    janela.addEventListener("close", () => a.focus());
  }

  const aviso = document.querySelector("[data-copiar-aviso]");
  for (const b of document.querySelectorAll("[data-copiar]")) {
    if (!navigator.clipboard) continue;
    b.hidden = false;
    b.addEventListener("click", async () => {
      const alvo = document.getElementById(b.dataset.copiar);
      try {
        await navigator.clipboard.writeText(alvo.textContent.trim());
        if (aviso) aviso.textContent = b.dataset.copiado;
      } catch {
        // sem permissão: seleciona o texto para a pessoa copiar à mão
        const sel = getSelection();
        const r = document.createRange();
        r.selectNodeContents(alvo);
        sel.removeAllRanges();
        sel.addRange(r);
      }
    });
  }
})();

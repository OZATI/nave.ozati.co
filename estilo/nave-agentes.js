/* NAVE · Mapa da tripulação e página de cada astronauta: busca, índice da página, capa do livro, botão "Copiar prompt"
   e país escolhido. Sem este script a página funciona igual: tudo aparece e o prompt fica visível para copiar à mão.
   iniciar(raiz) roda de novo quando a troca de idioma (nave-idioma-vivo.js) põe um <main> novo na página. */
(() => {
  let ioAnterior = null;
  let largoAnterior = null;
  let atualizarRolos = () => {};
  addEventListener("load", () => atualizarRolos());

  function iniciar(raiz = document) {
  const $ = (s) => raiz.querySelector(s);
  const $$ = (s) => [...raiz.querySelectorAll(s)];
  // Faixas que rolam para o lado: marca de que lado ainda há astronautas (a máscara e as setas usam isso).
  const rtl = document.documentElement.dir === "rtl";
  const suave = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const rolos = $$("[data-ag-rolo]").map((rolo) => {
    const lista = rolo.querySelector(".ag-lista");
    const marcar = () => {
      const pos = Math.abs(lista.scrollLeft);
      const resto = lista.scrollWidth - lista.clientWidth - pos;
      rolo.toggleAttribute("data-tem-ant", pos > 2);
      rolo.toggleAttribute("data-tem-prox", resto > 2);
    };
    let pedido = 0;
    lista.addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; marcar(); }); }, { passive: true });
    for (const b of rolo.querySelectorAll("[data-ag-seta]")) {
      b.hidden = false;
      b.addEventListener("click", () => {
        const sentido = (b.dataset.agSeta === "prox" ? 1 : -1) * (rtl ? -1 : 1);
        lista.scrollBy({ left: sentido * lista.clientWidth * 0.9, behavior: suave });
      });
    }
    // Shift + roda do mouse com o cursor sobre a faixa: passa um astronauta por vez (o encaixe da faixa
    // desfaz passos pequenos). Na ponta da faixa não segura o gesto, para a página seguir normal.
    let espera = 0;
    lista.addEventListener("wheel", (e) => {
      if (!e.shiftKey || e.ctrlKey || e.metaKey) return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!d) return;
      const pos = Math.abs(lista.scrollLeft);
      const fim = lista.scrollWidth - lista.clientWidth;
      if ((d < 0 && pos <= 2) || (d > 0 && pos >= fim - 2)) return;
      e.preventDefault();
      if (espera) return;
      espera = setTimeout(() => { espera = 0; }, 260);
      const card = lista.querySelector(".ag:not([hidden])");
      const passo = card ? card.getBoundingClientRect().width + (parseFloat(getComputedStyle(lista).columnGap) || 0) : lista.clientWidth * 0.9;
      lista.scrollBy({ left: Math.sign(d) * (rtl ? -1 : 1) * passo, behavior: suave });
    }, { passive: false });
    if ("ResizeObserver" in window) new ResizeObserver(marcar).observe(lista);
    rolo.classList.add("ag-rolo--js");
    marcar();
    return marcar;
  });
  atualizarRolos = () => rolos.forEach((m) => m());
  // A dica do Shift só aparece onde há mouse (no celular a faixa já rola com o dedo).
  const dica = $("[data-ag-dica]");
  if (dica && rolos.length && matchMedia("(hover: hover) and (pointer: fine)").matches) dica.hidden = false;

  const busca = $("[data-ag-busca]");
  const campo = busca && busca.querySelector("input");
  const nada = $("[data-ag-nada]");
  const conta = $("[data-ag-conta]");
  const contaInicial = conta && conta.textContent;
  if (campo) {
    busca.hidden = false;
    const cards = $$(".ag[data-busca]");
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
      for (const col of $$(".ag-col")) col.hidden = !col.querySelector(".ag:not([hidden])");
      atualizarRolos();
      if (nada) nada.hidden = achados > 0;
      if (conta) conta.textContent = termos.length ? conta.dataset.modelo.replace("{n}", achados).replace("{t}", cards.length) : contaInicial;
    };
    campo.addEventListener("input", filtrar);
  }

  // título do mapa, para o resultado do filtro aparecer colado nela. Em tela larga (96rem) volta ao trilho lateral.
  if (largoAnterior) largoAnterior.mq.removeEventListener("change", largoAnterior.fn);
  largoAnterior = null;
  const topoMapa = $(".ag-mapa-topo");
  const miolo = $(".ag-trilho-miolo");
  if (campo && topoMapa && miolo) {
    const bloco = document.createElement("div");
    bloco.className = "ag-busca-bloco";
    busca.before(bloco);
    bloco.append(busca);
    if (conta) bloco.append(conta);
    const largo = matchMedia("(min-width: 96rem)");
    const posicionar = () => {
      const alvo = largo.matches ? miolo : topoMapa;
      if (bloco.parentElement === alvo) return;
      const comFoco = document.activeElement === campo;
      if (largo.matches) miolo.prepend(bloco); else topoMapa.append(bloco);
      if (comFoco) campo.focus({ preventScroll: true });
    };
    posicionar();
    largo.addEventListener("change", posicionar);
    largoAnterior = { mq: largo, fn: posicionar };
  }

  // Índice do trilho lateral (só aparece em tela larga): marca a parte da página que está na tela.
  if (ioAnterior) ioAnterior.disconnect();
  const links = $$(".ag-indice a[href^='#']");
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
    ioAnterior = io;
  }

  // Capa do livro: o clique abre a capa grande numa janela. Sem JS (ou sem <dialog>), o link abre a imagem.
  for (const a of $$("[data-capa]")) {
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

  // Aviso de copiado: o da caixa do botão (data-copiar-zona, ex.: "Adicionar o time todo" no mapa) ou, sem caixa,
  // o da página (caixa Instalar do astronauta). Esvazia antes de escrever para o leitor de tela falar de novo a cada clique.
  const avisoPagina = $("[data-copiar-aviso]");
  for (const b of $$("[data-copiar]")) {
    if (!navigator.clipboard) continue;
    b.hidden = false;
    const zona = b.closest("[data-copiar-zona]");
    const aviso = (zona && zona.querySelector("[data-copiar-aviso]")) || avisoPagina;
    b.addEventListener("click", async () => {
      const alvo = document.getElementById(b.dataset.copiar);
      try {
        await navigator.clipboard.writeText(alvo.textContent.trim());
        if (aviso) {
          aviso.textContent = "";
          setTimeout(() => { aviso.textContent = b.dataset.copiado; }, 60);
        }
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

  // País (seção "Onde a sua empresa fica"): mostra só o bloco do país escolhido. A escolha fica no aparelho
  // (nave_pais) e vale nas outras páginas e na troca de idioma; sem escolha, vale o país do idioma da página
  // (português: Brasil; inglês: Estados Unidos). Se o país salvo não existe nesta página, usa o padrão dela.
  for (const sec of $$("[data-ag-pais]")) {
    const seg = sec.querySelector("[data-ag-pais-seg]");
    const blocos = [...sec.querySelectorAll("[data-pais]")];
    const opcoes = seg ? [...seg.querySelectorAll("input[type=radio]")] : [];
    if (!opcoes.length) continue;
    let salvo = null;
    try { salvo = localStorage.getItem("nave_pais"); } catch (_) {}
    const tem = (p) => opcoes.some((o) => o.value === p);
    const mostrar = (p) => {
      for (const o of opcoes) o.checked = o.value === p;
      for (const b of blocos) b.hidden = b.dataset.pais !== p;
    };
    mostrar(tem(salvo) ? salvo : tem(sec.dataset.padrao) ? sec.dataset.padrao : opcoes[0].value);
    seg.hidden = false;
    sec.classList.add("as-pais--js");
    seg.addEventListener("change", (e) => {
      const p = e.target.value;
      mostrar(p);
      try { localStorage.setItem("nave_pais", p); } catch (_) {}
    });
  }
  atualizarRolos();
  }

  iniciar();
  window.naveAgentes = { iniciar };
})();

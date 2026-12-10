/* NAVE · Troca de idioma nas páginas de agentes sem recarregar e sem mudar o endereço.
   Igual à home (i18n/i18n.js): o seletor troca os textos na hora, a escolha fica salva no aparelho (nave_idioma,
   a mesma chave da home) e vale na próxima visita. As páginas /en/agents/ continuam existindo, geradas pelo
   ferramentas/gerar-agentes.py, só para buscadores e para quem abre um link direto; elas são o "dicionário":
   este script baixa a outra versão da mesma página, troca o <main> e espelha os textos do topo e do rodapé
   (sem recriar os elementos, para o menu, o tema e o seletor seguirem funcionando).
   Sem fetch ou se algo não bater, o clique segue o link normal e a página da outra língua carrega. */
(() => {
  "use strict";
  const raiz = document.documentElement;
  const script = document.currentScript;
  if (!script || !window.fetch || !window.DOMParser) return soltar();
  const CHAVE = "nave_idioma";
  const ATRIBUTOS = ["href", "hreflang", "lang", "aria-label", "aria-current", "title", "alt", "placeholder", "src", "srcset"];
  const URLS = ["href", "src", "poster", "action", "data"];

  // endereço de cada idioma: do script do <head> (gerado com a página) ou, sem ele, do próprio seletor
  const pares = { ...(window.naveParesIdioma || {}) };
  for (const a of document.querySelectorAll("[data-seletor-idioma] .si-lista a[hreflang]")) pares[a.hreflang] ||= a.getAttribute("href");
  const enderecos = {};
  for (const [cod, u] of Object.entries(pares)) enderecos[cod] = new URL(u, location.href).href;
  if (Object.keys(enderecos).length < 2) return soltar();

  // a página PT e a EN de cada astronauta: links da versão baixada apontam para a pasta PT (o endereço não muda;
  // o idioma salvo decide o texto na página seguinte). Vale para a pasta dos agentes e para a home.
  const BASE = new URL("../", script.src).href; // pasta pagina/
  const paraPt = (u) => {
    if (!u.startsWith(BASE)) return u;
    const resto = u.slice(BASE.length);
    if (resto.startsWith("en/agents/")) return BASE + "agentes/" + resto.slice("en/agents/".length);
    if (/^en\/?(#.*)?$/.test(resto)) return BASE + resto.replace(/^en\/?/, "");
    return u;
  };
  const dePasta = location.href.startsWith(BASE + "en/") ? "en" : "pt-BR"; // idioma do endereço aberto

  const cache = {};
  const adiantado = window.naveIdiomaAdiantado;
  const baixar = (cod) =>
    (cache[cod] ||= (adiantado?.cod === cod ? adiantado.pedido : fetch(enderecos[cod]).then((r) => {
      if (!r.ok) throw new Error(`idioma: ${cod} ${r.status}`);
      return r.text();
    })).then((html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      // endereços relativos da outra versão viram absolutos (ela mora em outra pasta); âncoras (#) ficam
      const base = doc.createElement("base");
      base.href = enderecos[cod];
      doc.head.prepend(base);
      for (const el of doc.body.querySelectorAll(URLS.map((n) => `[${n}]`).join(","))) {
        for (const n of URLS) {
          const v = el.getAttribute(n);
          if (v === null || v.startsWith("#") || /^(mailto|tel|data|javascript):/i.test(v)) continue;
          let abs = new URL(v, enderecos[cod]).href;
          if (n === "href" && el.localName === "a" && !el.hasAttribute("hreflang") && !el.hasAttribute("download") && dePasta === "pt-BR") abs = paraPt(abs);
          el.setAttribute(n, abs);
        }
        const ss = el.getAttribute("srcset");
        if (ss) el.setAttribute("srcset", ss.split(",").map((p) => p.trim().replace(/^\S+/, (u) => new URL(u, enderecos[cod]).href)).join(", "));
      }
      return doc;
    }));

  // Espelha os textos e alguns atributos de "novo" em "vivo", que têm a mesma forma. Elementos que outros
  // scripts acrescentaram no vivo são pulados. Primeiro confere (ensaio), depois aplica: ou tudo ou nada.
  function espelhar(vivo, novo, aplicar) {
    if (aplicar) {
      for (const n of ATRIBUTOS) {
        const v = novo.getAttribute(n);
        if (v !== null) { if (vivo.getAttribute(n) !== v) vivo.setAttribute(n, v); }
        else if (n === "aria-current" || n === "lang" || n === "hreflang") vivo.removeAttribute(n);
      }
    }
    if (novo.localName === "svg") return;
    const textos = (el) => [...el.childNodes].filter((c) => c.nodeType === 3 && c.data.trim());
    const tv = textos(vivo), tn = textos(novo);
    if (tv.length !== tn.length) throw new Error("textos");
    if (aplicar) tn.forEach((t, i) => { if (tv[i].data !== t.data) tv[i].data = t.data; });
    const fv = [...vivo.children];
    let j = 0;
    for (const filho of novo.children) {
      while (j < fv.length && fv[j].localName !== filho.localName) j++;
      if (j >= fv.length) throw new Error("forma");
      espelhar(fv[j++], filho, aplicar);
    }
  }

  const aviso = document.createElement("div");
  aviso.setAttribute("role", "status");
  aviso.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";

  let atual = raiz.lang || "pt-BR";
  let pedido = 0;
  async function trocar(cod) {
    if (!enderecos[cod] || cod === atual) return;
    const meu = ++pedido;
    const doc = await baixar(cod);
    if (meu !== pedido) return; // chegou outro clique: vale o último
    const pares = [
      [document.querySelector("header.site-header"), doc.querySelector("header.site-header")],
      [document.querySelector("footer.site-footer"), doc.querySelector("footer.site-footer")],
      [document.querySelector("a.skip-link"), doc.querySelector("a.skip-link")],
    ].filter(([a, b]) => a && b);
    const mainVivo = document.getElementById("conteudo");
    const mainNovo = doc.getElementById("conteudo");
    if (!mainVivo || !mainNovo) throw new Error("main");
    for (const [a, b] of pares) espelhar(a, b, false); // ensaio: se algo não bater, nada muda

    // mantém na tela a mesma parte da página (a seção que está no alto)
    const secoes = [...mainVivo.querySelectorAll("section[id], h2[id], h3[id]")].filter((el) => !el.closest("nav, aside"));
    const ancora = secoes.find((el) => el.getBoundingClientRect().bottom > 80);
    const desvio = ancora ? ancora.getBoundingClientRect().top : 0;

    for (const [a, b] of pares) espelhar(a, b, true);
    const novo = document.importNode(mainNovo, true);
    mainVivo.replaceWith(novo);

    document.title = doc.title;
    const desc = doc.querySelector('meta[name="description"]')?.content;
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
    raiz.lang = doc.documentElement.lang || cod;
    const dir = doc.documentElement.getAttribute("dir");
    dir ? raiz.setAttribute("dir", dir) : raiz.removeAttribute("dir");
    for (const d of document.querySelectorAll("[data-seletor-idioma]")) {
      const lista = d.querySelector(".si-lista");
      for (const a of d.querySelectorAll(".si-lista a[hreflang]")) {
        if (a.hreflang === cod) { a.setAttribute("aria-current", "page"); lista?.prepend(a.closest("li")); }
        else a.removeAttribute("aria-current");
      }
    }
    atual = cod;
    raiz.setAttribute("data-idioma", cod);
    window.naveAgentes?.iniciar(novo);

    const mesma = ancora?.id && document.getElementById(ancora.id);
    if (mesma) scrollBy({ top: mesma.getBoundingClientRect().top - desvio, behavior: "instant" });
    document.dispatchEvent(new CustomEvent("nave:idioma", { detail: { codigo: cod } }));
  }

  // cliques no seletor (topo e rodapé)
  document.addEventListener("click", (e) => {
    const a = e.target.closest?.("[data-seletor-idioma] .si-lista a[hreflang]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const cod = a.hreflang;
    if (!enderecos[cod]) return; // idioma sem esta página: segue o link
    e.preventDefault();
    try { localStorage.setItem(CHAVE, cod); } catch (_) {}
    const d = a.closest("[data-seletor-idioma]");
    const nome = a.textContent.trim(); // lido antes: a troca reescreve os links da lista
    d.open = false;
    trocar(cod)
      .then(() => {
        d.querySelector("summary")?.focus({ preventScroll: true });
        if (!aviso.isConnected) document.body.append(aviso);
        aviso.textContent = nome;
      })
      .catch(() => { location.href = enderecos[cod]; });
  });

  // ao abrir: idioma decidido pelo script do <head> (escolha salva, ?idioma= ou idioma do navegador)
  function soltar() { raiz.style.visibility = ""; }
  const alvo = raiz.getAttribute("data-idioma-alvo");
  raiz.removeAttribute("data-idioma-alvo");
  if (alvo && alvo !== atual && enderecos[alvo]) {
    const ir = () => trocar(alvo).catch(() => {}).finally(soltar);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ir, { once: true });
    else ir();
  } else soltar();

  window.naveIdiomaVivo = { trocar, atual: () => atual };
})();


(() => {
  "use strict";
  const raiz = document.documentElement;
  const script = document.currentScript;
  if (!script || !window.fetch) return soltar();
  const BASE = new URL("../", script.src).href; // pasta pagina/
  const CHAVE = "nave_idioma";
  const PULAR = "script,style,noscript,template,details[data-seletor-idioma]";
  const ATRIBUTOS = ["alt", "aria-label", "title", "placeholder", "content"];
  const BLOCO = "p,li,h1,h2,h3,h4,h5,h6,dt,dd,summary,figcaption,blockquote,td,th,label,button,div.faixa,div.balao,div.topo";
  // só espaços do HTML (não junta o espaço que não quebra linha)
  const junta = (t) => t.replace(/[ \t\n\r\f]+/g, " ").replace(/^ | $/g, "");

  // 1. Fotografia da página como veio do servidor, antes dos outros scripts mexerem
  const nos = []; // { no, original, atual }
  const atrs = []; // { el, nome, original, atual }
  const filtro = { acceptNode: (n) => (n.nodeType === 1 && n.matches(PULAR) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) };
  const andar = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, filtro);
  for (let n = andar.currentNode; n; n = andar.nextNode()) {
    if (n.nodeType === 3) {
      const t = junta(n.data);
      if (t) nos.push({ no: n, original: t, atual: t });
      continue;
    }
    for (const nome of ATRIBUTOS) {
      if (nome === "content" && n.localName !== "meta") continue;
      const v = n.getAttribute(nome);
      const t = v && junta(v);
      if (t) atrs.push({ el: n, nome, original: t, atual: t });
    }
  }

  const seletores = [...document.querySelectorAll("details[data-seletor-idioma]")];
  const linksDoIdioma = (d) => [...d.querySelectorAll(".si-lista a[hreflang]")];
  // código -> endereço da pasta do idioma (a mesma regra do gerar-idiomas.py: PT na raiz, zh-CN em zh-cn/)
  // (não lê o href do seletor: nas variantes, como hero-a.html, o link do PT aponta para a própria variante)
  const pastas = {};
  for (const a of seletores.flatMap(linksDoIdioma)) pastas[a.hreflang] = BASE + (a.hreflang === "pt-BR" ? "" : a.hreflang.toLowerCase() + "/");
  if (!Object.keys(pastas).length) return soltar();

  let atual = raiz.lang || "pt-BR";
  const inicial = atual;
  const dicionarios = {};
  // pedido já feito pelo script curto do <head> na primeira visita (carga rápida, 09/12): ganha o tempo de baixar este arquivo
  const adiantado = window.naveI18nAdiantado;
  const carregar = (cod) =>
    (dicionarios[cod] ||= (adiantado?.cod === cod ? adiantado.pedido : fetch(`${BASE}i18n/${cod.toLowerCase()}.json`, { cache: "no-cache" })).then((r) => {
      if (!r.ok) throw new Error(`i18n: ${cod} ${r.status}`);
      return r.json();
    }));

  // 2. Chave PT de cada texto (na página que já abre traduzida, pela tabela de volta do idioma dela)
  let chaves = null;
  async function prepararChaves() {
    if (chaves) return;
    const dic = inicial === "pt-BR" ? null : await carregar(inicial);
    const resolver = (lista, inverso) => {
      const vistos = {}, contagem = {};
      for (const r of lista) {
        const t = r.original;
        const i = (vistos[t] = (vistos[t] ?? -1) + 1);
        const v = inverso?.[t];
        r.chave = v === undefined ? t : Array.isArray(v) ? v[i] ?? t : v;
        r.n = contagem[r.chave] = (contagem[r.chave] ?? -1) + 1; // vez em que esse texto PT aparece
      }
    };
    resolver(nos, dic?.inverso);
    resolver(atrs, dic?.atributosInverso);
    chaves = true;
  }

  const traduzir = (tabela, r) => {
    const v = tabela?.[r.chave];
    return v === undefined ? r.chave : Array.isArray(v) ? v[r.n] ?? r.chave : v;
  };

  // 4. Aplicar um idioma
  const aviso = document.createElement("div");
  aviso.setAttribute("role", "status");
  aviso.setAttribute("data-i18n-aviso", ""); // lê em voz alta o idioma escolhido
  aviso.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";

  function aplicar(dic) {
    for (const r of nos) {
      if (junta(r.no.data) !== r.atual) continue; // outro script mudou esse texto: não mexe
      const novo = traduzir(dic.textos, r);
      if (novo === r.atual) continue;
      const m = r.no.data.match(/^([ \t\n\r\f]*)[\s\S]*?([ \t\n\r\f]*)$/);
      r.no.data = m[1] + novo + m[2];
      r.atual = novo;
    }
    for (const r of atrs) {
      const v = r.el.getAttribute(r.nome);
      if (v === null || junta(v) !== r.atual) continue;
      const novo = traduzir(dic.atributos, r);
      if (novo !== r.atual) r.el.setAttribute(r.nome, novo);
      r.atual = novo;
    }

    // links com destino por idioma (faixa do blog: os artigos só existem em PT e EN)
    for (const a of document.querySelectorAll("a[data-href-pt][data-href-en]")) {
      a.href = BASE + (dic.codigo === "pt-BR" ? a.dataset.hrefPt : a.dataset.hrefEn);
    }

    raiz.lang = dic.codigo;
    if (dic.dir === "rtl") raiz.dir = "rtl";
    else raiz.removeAttribute("dir");

    // fonte e ajustes do idioma (as páginas geradas marcam os seus com data-i18n-estilo)
    for (const s of document.querySelectorAll("style[data-i18n-estilo]")) s.remove();
    for (const css of dic.estilos || []) {
      const s = document.createElement("style");
      s.setAttribute("data-i18n-estilo", "");
      s.textContent = css.replaceAll("{raiz}", BASE);
      document.head.append(s);
    }

    // RTL: cada bloco de texto acha a própria direção (o que não tem tradução fica LTR)
    if (dic.dir === "rtl") {
      for (const el of document.body.querySelectorAll(BLOCO)) {
        if (el.hasAttribute("dir") || el.closest(PULAR)) continue;
        el.setAttribute("dir", "auto");
        el.setAttribute("data-i18n-dir", "");
      }
    } else {
      for (const el of document.querySelectorAll("[data-i18n-dir]")) {
        el.removeAttribute("dir");
        el.removeAttribute("data-i18n-dir");
      }
    }

    for (const d of seletores) {
      const resumo = d.querySelector("summary");
      const spans = resumo ? [...resumo.querySelectorAll(":scope > span")] : [];
      if (spans.length === 3) {
        spans[0].textContent = `${dic.rotulo}: `;
        spans[1].textContent = dic.sigla;
        spans[2].textContent = `, ${dic.nome}`;
      }
      const lista = d.querySelector(".si-lista");
      lista?.setAttribute("aria-label", dic.rotulo);
      for (const a of linksDoIdioma(d)) {
        if (a.hreflang === dic.codigo) {
          a.setAttribute("aria-current", "page");
          lista.prepend(a.closest("li"));
        } else a.removeAttribute("aria-current");
      }
    }
    atual = dic.codigo;
    raiz.setAttribute("data-idioma", atual);
    document.dispatchEvent(new CustomEvent("nave:idioma", { detail: { codigo: atual } }));
  }

  let pedido = 0;
  async function trocar(cod) {
    if (!pastas[cod]) return false;
    const meu = ++pedido;
    await prepararChaves();
    const dic = await carregar(cod);
    if (meu !== pedido) return false; // outro clique chegou antes deste terminar: vale o último
    if (cod !== atual) aplicar(dic); // só os textos mudam; o endereço fica como está
    return true;
  }

  // 5. Cliques no seletor
  for (const d of seletores) {
    d.addEventListener("click", (e) => {
      const a = e.target.closest?.(".si-lista a[hreflang]");
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const cod = a.hreflang;
      try { localStorage.setItem(CHAVE, cod); } catch (_) {}
      d.open = false;
      trocar(cod)
        .then(() => {
          d.querySelector("summary")?.focus({ preventScroll: true });
          if (!aviso.isConnected) document.body.append(aviso);
          aviso.textContent = a.textContent.trim();
        })
        .catch(() => { location.href = a.href; });
    });
  }

  // 6. Ao abrir: idioma escolhido pelo script do <head> (página PT) ou a escolha salva (link direto de uma pasta)
  function soltar() {
    raiz.style.visibility = ""; // o script do <head> esconde a página na primeira visita até a troca
  }
  let salvo = null;
  try { salvo = localStorage.getItem(CHAVE); } catch (_) {}
  // variantes de desenho (hero-a.html...) não trocam sozinhas: só a página principal e as pastas
  const principal = /\/(index\.html)?$/.test(location.pathname);
  const alvo = raiz.getAttribute("data-i18n-alvo") || (principal && salvo && salvo !== atual && pastas[salvo] ? salvo : null);
  raiz.removeAttribute("data-i18n-alvo");
  if (alvo && alvo !== atual && pastas[alvo]) {
    carregar(alvo).catch(() => {}); // já começa a baixar
    // troca só depois do HTML inteiro lido, para pegar também os textos que vêm abaixo deste script
    const ir = () => trocar(alvo).catch(() => {}).finally(soltar);
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ir, { once: true });
    else ir();
  } else soltar();

  window.naveIdioma = { trocar: (cod) => trocar(cod), atual: () => atual };
})();

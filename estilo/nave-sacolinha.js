
(() => {
  "use strict";
  const CHAVE = "nave_sacolinha";
  const MAX = 30;
  const VALIDO = /^(equipe|astronauta):[a-z0-9][a-z0-9-]{0,59}$/;
  const ORQ = "astronauta:orquestrador";
  let memoria = [];          // usada só quando o navegador não deixa guardar
  let semGuardar = false;
  let digitado = {};         // sobrevive a fechar o painel e à troca de idioma; não vai para o armazenamento
  let abriuDe = null;        // para onde o foco volta quando o painel fecha
  let enviando = false;

  const limpar = (l) => [...new Set((Array.isArray(l) ? l : []).filter((i) => typeof i === "string" && VALIDO.test(i)))].slice(0, MAX);
  const ler = () => {
    if (semGuardar) return [...memoria];
    let cru = null;
    try { cru = localStorage.getItem(CHAVE); } catch (_) { semGuardar = true; return [...memoria]; }
    try { return limpar(JSON.parse(cru)?.itens); } catch (_) { return []; } // texto estragado = nave vazia
  };
  const gravar = (l) => {
    memoria = limpar(l);
    try { memoria.length ? localStorage.setItem(CHAVE, JSON.stringify({ v: 1, itens: memoria })) : localStorage.removeItem(CHAVE); } catch (_) { semGuardar = true; }
    document.dispatchEvent(new CustomEvent("nave:sacolinha"));
  };
  window.naveSacolinha = { itens: ler };

  // aviso lido em voz alta, sem mexer no foco; com "visivel", aparece também na tela por alguns segundos
  const voz = document.createElement("div");
  voz.setAttribute("role", "status");
  voz.className = "visually-hidden";
  let some = 0;
  const dizer = (t, visivel) => {
    const p = painel(), alvo = p?.open ? p : document.body;
    clearTimeout(some);
    voz.className = visivel ? "sac-aviso" : "visually-hidden";
    if (visivel) some = setTimeout(() => { voz.className = "visually-hidden"; }, 7000);
    if (voz.parentNode !== alvo) alvo.append(voz);
    voz.textContent = "";
    setTimeout(() => { voz.textContent = t; }, 60);
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const painel = () => $("[data-sac]");
  const cria = (tag, classe, texto) => {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
  };
  const troca = (t, v) => t.replace(/\{(\w)\}/g, (_, k) => v[k] ?? "");

  // dados do mapa (só existem na página que tem o painel); trocam junto com o idioma.
  // itens["equipe:comercial"] = { n: nome, c: cor, m: membros, k: combina com, a: escolhidos pela área }; nome e cor vêm do cartão
  let bruto = null, dados = null;
  const info = () => {
    const el = $("[data-sac-dados]");
    if (el === bruto) return dados;
    bruto = el;
    dados = el ? JSON.parse(el.textContent) : null;
    if (!dados) return null;
    dados.itens = {};
    const por = (id, li, nome, resto) => { if (li) dados.itens[id] = { n: $(nome, li).textContent, c: li.style.getPropertyValue("--cor"), ...resto }; };
    const ids = (tipo, l) => l.split(" ").map((s) => `${tipo}:${s}`);
    for (const [s, [m, k, a]] of Object.entries(dados.e)) por(`equipe:${s}`, $(`#equipe-${s}`), ".eq-nome", { m: ids("astronauta", m), k: ids("equipe", k), a: a ? ids("astronauta", a) : [] });
    for (const b of $$('.ag [data-sac-item^="astronauta:"]')) por(b.dataset.sacItem, b.closest("li"), ".ag-nome");
    return dados;
  };
  const conhecidos = () => { const d = info(); return d ? ler().filter((i) => d.itens[i]) : ler(); };

  function botoes() {
    const l = ler();
    for (const b of $$("[data-sac-item]")) {
      b.hidden = false;
      b.classList.toggle("is-on", l.includes(b.dataset.sacItem));
    }
  }

  function mudar(item, por) {
    const l = ler(), d = info();
    const nome = d?.itens[item]?.n;
    if (por && !l.includes(item)) {
      if (l.length >= MAX) { if (d) dizer(d.t.cheia, true); return false; }
      l.push(item);
    } else if (!por) {
      const i = l.indexOf(item);
      if (i >= 0) l.splice(i, 1);
    }
    gravar(l);
    if (nome) dizer(troca(por ? d.t.entrou : d.t.saiu, { n: nome }));
    return true;
  }

  // com 2 equipes ou mais o Orquestrador entra junto: vai na lista, no resumo, no WhatsApp e no pedido, mas não é guardado
  const comOrq = (l, d) => (l.filter((i) => i.startsWith("equipe:")).length > 1 && d.itens[ORQ] && !dentro(l, d).has(ORQ) ? [...l, ORQ] : l);

  function linha(item, d, acao) {
    const x = d.itens[item];
    const li = cria("li", "sac-item");
    li.style.setProperty("--cor", x.c);
    const txt = cria("div", "sac-item-t");
    txt.append(cria("span", "sac-item-n", x.n), cria("span", "sac-item-l", (item.startsWith("equipe:") ? d.t.tipo_e : d.t.tipo_a) + (acao ? "" : ` · ${d.t.junto}`)));
    if (!acao) { li.append(txt); return li; } // entrou junto: não tem o que tirar
    const b = cria("button", acao === "por" ? "button button-secondary button-compact" : "button-icon");
    b.type = "button";
    b.dataset[acao === "por" ? "sacPor" : "sacTirar"] = item;
    b.setAttribute("aria-label", troca(d.t[acao], { n: x.n }));
    if (acao === "por") b.textContent = d.t.mais;
    else b.innerHTML = '<svg class="i" aria-hidden="true" focusable="false"><use href="#i-x"/></svg>';
    li.append(txt, b);
    return li;
  }

  // o que a nave já tem: as equipes e os astronautas de dentro delas
  const dentro = (l, d) => new Set(l.flatMap((i) => [i, ...(d.itens[i].m || [])]));

  function sugestoes(l, d) {
    const tem = dentro(l, d), out = [];
    for (const i of l) {
      const lista = i.startsWith("equipe:") ? d.itens[i].k || []
        : Object.keys(d.itens).filter((e) => d.itens[e].m?.includes(i) || d.itens[e].a?.includes(i)); // astronauta avulso: a equipe de que ele faz parte (ou a da área dele)
      for (const s of lista) if (!tem.has(s) && !out.includes(s)) out.push(s);
    }
    return out.slice(0, 3);
  }

  function desenhar() {
    botoes();
    const p = painel(), d = info();
    if (!p || !d) return;
    const l = conhecidos();
    if (l.length < ler().length) return gravar(l); // slug que saiu do mapa: some da lista e do contador (e redesenha)
    $("[data-sac-vazio]", p).hidden = l.length > 0;
    $("[data-sac-cheio]", p).hidden = !l.length;
    const todos = comOrq(l, d);
    $("[data-sac-lista]", p).replaceChildren(...todos.map((i) => linha(i, d, l.includes(i) && "tirar")));
    const notas = [];
    for (const i of l) {
      const e = l.find((q) => d.itens[q].m?.includes(i));
      if (e) notas.push(troca(d.t.ja, { n: d.itens[i].n, e: d.itens[e].n }));
    }
    if (todos !== l) notas.push(d.t.orq);
    const nota = $("[data-sac-nota]", p);
    nota.hidden = !notas.length;
    nota.textContent = notas.join(" ");
    const s = sugestoes(l, d);
    $("[data-sac-comb]", p).hidden = !s.length;
    $("[data-sac-comb-lista]", p).replaceChildren(...s.map((i) => linha(i, d, "por")));
    for (const ul of $$("[data-sac-resumo]", p)) ul.replaceChildren(...todos.map((i) => cria("li", "", d.itens[i].n)));
    const nomes = todos.map((i) => `- ${i.startsWith("equipe:") ? d.t.tipo_e : d.t.tipo_a}: ${d.itens[i].n}`);
    const wa = $("[data-sac-wa]", p);
    wa.href = wa.href.split("?")[0] + "?text=" + encodeURIComponent([d.t.wa, ...nomes].join("\n"));
  }

  function vista(nome, foco = true) {
    const p = painel();
    for (const v of $$("[data-sac-vista]", p)) v.hidden = v.dataset.sacVista !== nome;
    const t = $(`[data-sac-vista="${nome}"] .sac-t`, p);
    p.setAttribute("aria-labelledby", t.id);
    p.scrollTop = 0;
    if (foco) t.focus();
  }

  function abrir(de) {
    const p = painel();
    if (!p || p.open) return;
    abriuDe = de || null;
    desenhar();
    vista("nave", false);
    p.showModal();
    $(".sac-t", p).focus();
  }

  // ---- formulário
  const api = () => String(window.NAVE_CONFIG?.propostaApi || "");
  const CAMPOS = ["nome", "email", "empresa", "whatsapp"];
  const regra = {
    nome: (v) => v.length >= 2 && v.length <= 120,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    empresa: (v) => v.length >= 2 && v.length <= 120,
    whatsapp: (v) => { if (!v) return true; const n = v.replace(/\D/g, "").length; return /^[\d+\s()-]+$/.test(v) && n >= 10 && n <= 15; },
  };
  const valor = (f, c) => f.elements[c].value.trim();

  function erroCampo(f, c, texto) {
    const e = $(`#sac-${c}-erro`, f), i = f.elements[c];
    e.textContent = texto || "";
    e.hidden = !texto;
    texto ? i.setAttribute("aria-invalid", "true") : i.removeAttribute("aria-invalid");
  }
  function mostrarErros(f, campos) {
    const d = info(), caixa = $("[data-sac-erros]", f);
    for (const c of CAMPOS) erroCampo(f, c, campos.includes(c) ? d.t["e_" + c] : "");
    $("[data-sac-erros-lista]", f).replaceChildren(...campos.map((c) => {
      const li = cria("li");
      if (!CAMPOS.includes(c)) { li.textContent = d.t["e_" + c]; return li; }
      const a = cria("a", "", d.t["e_" + c]);
      a.href = `#sac-${c}`;
      a.addEventListener("click", (e) => { e.preventDefault(); f.elements[c].focus(); });
      li.append(a);
      return li;
    }));
    caixa.hidden = !campos.length;
    if (campos.length) caixa.focus();
  }
  function falha(f, texto) {
    const a = $("[data-sac-falha]", f);
    a.textContent = texto || "";
    a.hidden = !texto;
    if (texto && !painel().open) dizer(texto, true);
    if (texto) a.scrollIntoView({ block: "nearest" });
  }
  function espera(d, s) {
    const seg = Number(s) > 0 ? Number(s) : 3600;
    return seg > 5400 ? troca(d.t.limite_h, { h: Math.ceil(seg / 3600) }) : troca(d.t.limite, { m: Math.max(1, Math.ceil(seg / 60)) });
  }

  async function enviar(f) {
    if (enviando) return;
    const d = info(), itens = conhecidos();
    falha(f, "");
    const ruins = CAMPOS.filter((c) => !regra[c](valor(f, c)));
    if (!itens.length) ruins.push("itens");
    mostrarErros(f, ruins);
    if (ruins.length) return;

    const corpo = {
      nome: valor(f, "nome"), email: valor(f, "email"), empresa: valor(f, "empresa"),
      itens: comOrq(itens, d).slice(0, MAX).map((i) => { const [tipo, slug] = i.split(":"); return { tipo, slug }; }),
      idioma: document.documentElement.lang === "en" ? "en" : "pt-BR", origem: "agentes", site: f.elements.site.value,
    };
    if (valor(f, "whatsapp")) corpo.whatsapp = valor(f, "whatsapp");
    const b = $("[data-sac-enviar]", f), rotulo = b.textContent;
    enviando = true;
    b.setAttribute("aria-disabled", "true");
    b.textContent = d.t.enviando;
    const corta = new AbortController();
    const relogio = setTimeout(() => corta.abort(), 15000);
    try {
      const r = await fetch(api(), { method: "POST", credentials: "omit", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo), signal: corta.signal });
      const j = await r.json().catch(() => ({}));
      if (r.status === 201 && j.ok) {
        digitado = {};
        f.reset();
        gravar([]);
        if (painel().open) vista("ok");
        else dizer($("#sac-ok-t").textContent, true); // fechou o painel durante o envio
      } else if (r.status === 422 && Array.isArray(j.campos)) {
        const meus = j.campos.filter((c) => CAMPOS.includes(c) || c === "itens");
        meus.length ? mostrarErros(f, meus) : falha(f, d.t.servidor);
      } else if (r.status === 429) falha(f, espera(d, r.headers.get("Retry-After")));
      else falha(f, d.t.servidor);
    } catch (_) {
      falha(f, d.t.servidor); // sem rede ou passou de 15 s; o que foi digitado continua no formulário
    } finally {
      clearTimeout(relogio);
      enviando = false;
      b.removeAttribute("aria-disabled");
      b.textContent = rotulo;
    }
  }

  // ---- cliques (na página toda: a troca de idioma recria o miolo)
  document.addEventListener("click", (e) => {
    const alvo = e.target.closest?.("[data-sac-item],[data-sac-topo],[data-sac-fechar],[data-sac-voltar],[data-sac-pedir],[data-sac-tirar],[data-sac-por],[data-sac]");
    if (!alvo) return;
    const p = painel(), a = alvo.dataset;
    if (a.sacItem) { mudar(a.sacItem, !ler().includes(a.sacItem)); return; }
    if ("sacTopo" in a) {
      if (!p || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // sem painel nesta página: segue o link
      e.preventDefault();
      abrir(alvo);
      return;
    }
    if (!p) return;
    if ("sacFechar" in a) { if (alvo.localName === "a") abriuDe = null; p.close(); }
    else if ("sacVoltar" in a) vista("nave");
    else if ("sacPedir" in a) {
      if (!api()) { vista("direto"); return; }
      const f = $("[data-sac-form]", p);
      for (const c of CAMPOS) if (!f.elements[c].value && digitado[c]) f.elements[c].value = digitado[c];
      vista("form");
    } else if (a.sacTirar || a.sacPor) {
      const lista = alvo.closest("ul"), n = [...lista.children].indexOf(alvo.closest("li"));
      mudar(a.sacTirar || a.sacPor, !!a.sacPor);
      const resto = $$("button", lista); // o botão clicado sumiu: o foco vai para o vizinho ou para o título
      (resto[Math.min(n, resto.length - 1)] || $(".sac-t", p)).focus();
    } else if (alvo === p && e.target === p) { // toque fora do painel
      const r = p.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) p.close();
    }
  });
  document.addEventListener("submit", (e) => { if (e.target.matches?.("[data-sac-form]")) { e.preventDefault(); enviar(e.target); } });
  document.addEventListener("input", (e) => {
    const f = e.target.closest?.("[data-sac-form]");
    if (!f || !CAMPOS.includes(e.target.name)) return;
    digitado[e.target.name] = e.target.value;
    if (e.target.getAttribute("aria-invalid") && regra[e.target.name](e.target.value.trim())) erroCampo(f, e.target.name, "");
  });
  document.addEventListener("close", (e) => {
    if (!e.target.matches?.("[data-sac]")) return;
    if (location.hash === "#sacola") history.replaceState(null, "", location.pathname + location.search);
    if (abriuDe?.isConnected) abriuDe.focus({ preventScroll: true });
    abriuDe = null;
  }, true);

  document.addEventListener("nave:sacolinha", desenhar);
  document.addEventListener("nave:idioma", () => document.dispatchEvent(new CustomEvent("nave:sacolinha")));
  addEventListener("storage", (e) => { if (!e.key || e.key === CHAVE) desenhar(); });
  addEventListener("pageshow", (e) => { if (e.persisted) desenhar(); });
  const pelaHash = () => {
    if (location.hash !== "#sacola") return;
    abrir($("[data-sac-topo]"));
    // depois de ir para a âncora, o navegador põe o foco no painel: devolve para o título
    setTimeout(() => { const p = painel(); if (p?.open && [p, document.body].includes(document.activeElement)) $(".sac-t", p).focus(); }, 60);
  };
  addEventListener("hashchange", pelaHash);
  document.dispatchEvent(new CustomEvent("nave:sacolinha"));
  pelaHash();
})();

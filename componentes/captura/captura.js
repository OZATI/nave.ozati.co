
(function () {
  "use strict";
  var q = new URLSearchParams(location.search);
  var UTM = ["utm_source", "utm_medium", "utm_campaign"];
  var utm = {};
  UTM.forEach(function (k) { var v = (q.get(k) || "").trim(); if (v) utm[k] = v.slice(0, 150); });

  // Os botões que levam à página de captura carregam junto as utm_* desta visita (sem cookie nem armazenamento)
  if (Object.keys(utm).length) {
    document.querySelectorAll('a[href*="contato/"]').forEach(function (a) {
      try {
        var u = new URL(a.href, location.href);
        if (!/\/contato\/$/.test(u.pathname)) return;
        Object.keys(utm).forEach(function (k) { if (!u.searchParams.has(k)) u.searchParams.set(k, utm[k]); });
        a.href = u.href;
      } catch (e) { /* link estranho: fica como está */ }
    });
  }

  var forms = document.querySelectorAll("form[data-captura]");
  if (!forms.length) return;

  var cfg = window.NAVE_CONFIG || {};
  var LOCAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  var endpoint = cfg.capturaApi || "";
  if (LOCAL && q.get("api") === "local") endpoint = "http://127.0.0.1:8790/api/captura";
  var POLITICA = "1"; // versão da Política de Privacidade mostrada (sobe junto com o texto)
  var tel = function () { return window.naveTelemetria; };

  function limpaOrigem(v) {
    v = String(v || "").toLowerCase().replace(/[^a-z0-9_\-:.\/#]/g, "").slice(0, 50);
    return /^[a-z0-9]/.test(v) ? v : "";
  }

  function novoId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  var CHAVE = "nave_captura_rascunho";
  var VALIDADE = 2 * 60 * 60 * 1000; // 2 h
  var CAMPOS_RASCUNHO = ["nome", "empresa", "whatsapp", "email", "tarefa", "tamanho_equipe"];
  function lerRascunho() {
    try {
      var d = JSON.parse(sessionStorage.getItem(CHAVE) || "null");
      if (!d || typeof d !== "object" || !d.v || typeof d.t !== "number" || Date.now() - d.t > VALIDADE) {
        sessionStorage.removeItem(CHAVE);
        return null;
      }
      return d.v;
    } catch (e) { return null; }
  }
  function gravarRascunho(form) {
    try {
      var v = {}, algum = false;
      CAMPOS_RASCUNHO.forEach(function (n) {
        var c = form.elements[n];
        if (c && c.value) { v[n] = c.value; algum = true; }
      });
      if (algum) sessionStorage.setItem(CHAVE, JSON.stringify({ t: Date.now(), v: v }));
      else sessionStorage.removeItem(CHAVE);
    } catch (e) {  }
  }
  function apagarRascunho() { try { sessionStorage.removeItem(CHAVE); } catch (e) {} }

  forms.forEach(function (form) {
    var raiz = form.closest("[data-captura-raiz]") || form.parentNode;
    var botao = form.querySelector("[data-captura-enviar]");
    var aviso = form.querySelector("[data-captura-aviso]");
    var caixaErros = form.querySelector("[data-captura-erros]");
    var listaErros = form.querySelector("[data-captura-lista]");
    var obrigado = raiz.querySelector("[data-captura-obrigado]");
    var conta = form.querySelector("[data-captura-conta]");
    var tarefa = form.elements.tarefa;
    var enviando = false;
    var enviado = false;
    var textoBotao = botao.textContent;

    var origem = form.getAttribute("data-origem") || "secao-captura";
    if (form.hasAttribute("data-origem-url")) {
      var o = limpaOrigem(q.get("origem"));
      if (o) origem = origem + ":" + o;
    }

    function msg(chave, troca) {
      var el = raiz.querySelector('[data-msg="' + chave + '"]');
      var t = el ? el.textContent.trim() : chave;
      return troca ? t.replace("{min}", troca) : t;
    }

    // com JavaScript o botão funciona (sem JS ele fica desligado e o aviso do <noscript> aparece)
    botao.disabled = false;

    function contar() {
      if (!conta) return;
      var n = tarefa.value.length;
      conta.textContent = n + "/1000";
      conta.classList.toggle("perto", n > 900);
    }
    tarefa.addEventListener("input", contar);

    var rasc = lerRascunho();
    if (rasc) {
      CAMPOS_RASCUNHO.forEach(function (n) {
        var c = form.elements[n];
        if (!c || c.value || typeof rasc[n] !== "string") return;
        c.value = rasc[n].slice(0, c.maxLength > 0 ? c.maxLength : 1000);
        if (c.tagName === "SELECT") c.dispatchEvent(new Event("change", { bubbles: true })); // redesenha o seletor
      });
    }
    contar();
    var adia = null, pendente = false;
    function guardar() { pendente = true; clearTimeout(adia); adia = setTimeout(function () { pendente = false; gravarRascunho(form); }, 300); }
    form.addEventListener("input", guardar);
    form.addEventListener("change", guardar);
    addEventListener("pagehide", function () { clearTimeout(adia); if (pendente && !enviado) gravarRascunho(form); });
    form.addEventListener("reset", function () { setTimeout(function () { gravarRascunho(form); contar(); }, 0); });

    // ---- erros por campo
    function campoErro(campo) { return form.querySelector("#" + campo.id + "-erro"); }

    function rotulo(campo) {
      var l = form.querySelector('label[for="' + campo.id + '"]');
      if (!l) return campo.name;
      var s = l.querySelector("span:not(.captura-opc)");
      if (campo.type === "checkbox") return ""; // a frase da caixa é longa: no resumo vai só a mensagem
      return (s || l).textContent.trim();
    }

    function limparCampo(campo) {
      campo.removeAttribute("aria-invalid");
      var p = campoErro(campo);
      if (p) { p.hidden = true; p.textContent = ""; }
      var li = listaErros.querySelector('[data-campo="' + campo.name + '"]');
      if (li) li.remove();
      if (!listaErros.children.length) caixaErros.hidden = true;
    }

    function mostrarErros(erros) {
      listaErros.textContent = "";
      var primeiro = null;
      Object.keys(erros).forEach(function (nome) {
        var campo = form.elements[nome];
        if (!campo || !campo.id) return;
        campo.setAttribute("aria-invalid", "true");
        var p = campoErro(campo);
        if (p) { p.textContent = erros[nome]; p.hidden = false; }
        var li = document.createElement("li");
        li.setAttribute("data-campo", nome);
        var a = document.createElement("a");
        a.href = "#" + campo.id;
        var r = rotulo(campo);
        a.textContent = r ? r + ": " + erros[nome] : erros[nome];
        a.addEventListener("click", function (e) { e.preventDefault(); campo.focus(); });
        li.appendChild(a);
        listaErros.appendChild(li);
        primeiro = primeiro || campo;
      });
      if (!primeiro) return false;
      caixaErros.hidden = false;
      caixaErros.focus();
      return true;
    }

    ["nome", "empresa", "whatsapp", "email", "tarefa", "tamanho_equipe", "consentimento"].forEach(function (n) {
      var c = form.elements[n];
      if (c) c.addEventListener(c.type === "checkbox" || c.tagName === "SELECT" ? "change" : "input", function () {
        if (c.getAttribute("aria-invalid")) limparCampo(c);
      });
    });

    function texto(n, min, max, erros) {
      var v = form.elements[n].value.trim();
      if (!v) erros[n] = msg("obrigatorio");
      else if (v.length < min) erros[n] = msg("curto");
      else if (v.length > max) erros[n] = msg("longo");
    }

    function validar() {
      var e = {};
      texto("nome", 2, 120, e);
      texto("empresa", 2, 120, e);
      var w = form.elements.whatsapp.value.trim();
      var limpo = w.replace(/[\s().\-]/g, "");
      var inter = /^(\+|00)/.test(limpo);
      var dig = limpo.replace(/^(\+|00)/, "");
      if (!w) e.whatsapp = msg("obrigatorio");
      else if (!/^\d+$/.test(dig) || (inter ? dig.length < 8 || dig.length > 15 : dig.length !== 10 && dig.length !== 11)) e.whatsapp = msg("whatsapp");
      var m = form.elements.email.value.trim();
      if (m && (m.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))) e.email = msg("email");
      texto("tarefa", 3, 1000, e);
      if (!form.elements.consentimento.checked) e.consentimento = msg("aceite");
      return e;
    }

    // códigos do servidor (422) -> texto da página
    function doServidor(erros) {
      var e = {}, geral = false;
      Object.keys(erros || {}).forEach(function (n) {
        var cod = erros[n];
        if (!form.elements[n] || !form.elements[n].id || cod === "versao_desconhecida") { geral = true; return; }
        if (n === "consentimento") e[n] = msg("aceite");
        else if (cod === "invalido") e[n] = msg(n === "whatsapp" || n === "email" ? n : "invalido");
        else e[n] = msg(cod === "obrigatorio" || cod === "curto" || cod === "longo" ? cod : "invalido");
      });
      return { campos: e, geral: geral };
    }

    // ---- avisos
    function avisar(tipo, texto) {
      aviso.textContent = texto;
      aviso.setAttribute("data-tipo", tipo);
      aviso.hidden = false;
    }
    function semAviso() { aviso.hidden = true; aviso.textContent = ""; aviso.removeAttribute("data-tipo"); }

    function ocupado(sim) {
      enviando = sim;
      botao.setAttribute("aria-disabled", sim ? "true" : "false");
      botao.textContent = sim ? msg("enviando") : textoBotao;
    }

    function pronto() {
      enviado = true;
      clearTimeout(adia);
      apagarRascunho();
      form.hidden = true;
      obrigado.hidden = false;
      obrigado.focus();
    }

    // ---- telemetria: "viu a captura" uma vez, quando metade do formulário aparece
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (ent) {
        if (!ent.some(function (x) { return x.isIntersecting; })) return;
        io.disconnect();
        if (tel()) tel().evento("visualizou_captura", { origem: origem });
      }, { threshold: 0.5 });
      io.observe(form);
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (enviando) return;
      semAviso();
      // o texto do botão volta ao do idioma atual (o i18n.js pode ter trocado)
      textoBotao = botao.textContent;
      var erros = validar();
      if (mostrarErros(erros)) return;
      caixaErros.hidden = true;
      if (!endpoint) return avisar("rascunho", msg("rascunho"));

      var f = form.elements;
      var corpo = {
        nome: f.nome.value.trim(), empresa: f.empresa.value.trim(), whatsapp: f.whatsapp.value.trim(),
        tarefa: f.tarefa.value.trim(), origem: origem, consentimento: true, politica_versao: POLITICA,
        idioma: document.documentElement.lang || "pt-BR", site: f.site.value
      };
      if (f.email.value.trim()) corpo.email = f.email.value.trim();
      if (f.tamanho_equipe.value) corpo.tamanho_equipe = f.tamanho_equipe.value;
      Object.keys(utm).forEach(function (k) { corpo[k] = utm[k]; });
      var eventId = novoId();
      var extra = tel() && tel().dadosServidor(eventId);
      if (extra) Object.keys(extra).forEach(function (k) { corpo[k] = extra[k]; });

      ocupado(true);
      var ctl = window.AbortController ? new AbortController() : null;
      var prazo = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
      fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(corpo), credentials: "omit", mode: "cors", signal: ctl ? ctl.signal : undefined
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { r: r, j: j }; });
      }).then(function (x) {
        var r = x.r, j = x.j;
        if (r.status === 201) {
          pronto();
          if (tel()) tel().evento("enviou_captura", { origem: origem, event_id: eventId });
        } else if (r.status === 422) {
          var d = doServidor(j.erros);
          if (!mostrarErros(d.campos) || d.geral) avisar("erro", msg("erro"));
        } else if (r.status === 429) {
          var s = Number(j.tentar_em) || Number(r.headers.get("Retry-After")) || 600;
          avisar("limite", msg("limite", String(Math.max(1, Math.ceil(s / 60)))));
        } else {
          avisar("erro", msg("erro"));
        }
      }).catch(function () {
        avisar(LOCAL ? "rascunho" : "erro", msg(LOCAL ? "rascunho" : "erro"));
      }).then(function () {
        clearTimeout(prazo);
        ocupado(false);
      });
    });
  });
})();


(function () {
  "use strict";
  var cfg = window.NAVE_CONFIG || {};
  var META = /^\d{5,20}$/.test(cfg.metaPixelId || "") ? cfg.metaPixelId : "";
  var GA4 = /^G-[A-Z0-9]{4,15}$/.test(cfg.ga4Id || "") ? cfg.ga4Id : "";
  var estado = "parado"; // parado | ligado | recusado
  var fila = [];
  var carregado = false; // scripts já baixados nesta visita (não baixa de novo)

  var api = {
    ativa: function () { return estado === "ligado"; },
    evento: function () {},
    dadosServidor: function () { return null; },
    motivo: META || GA4 ? "espera-aceite" : "sem-id"
  };
  window.naveTelemetria = api;
  if (!META && !GA4) return; // sem ID: fim, nada carrega

  function escolha() { return window.naveConsentimento ? window.naveConsentimento.escolha() : null; }

  function script(src) {
    var s = document.createElement("script");
    s.async = true;
    s.src = src;
    document.head.appendChild(s);
  }

  function ligar() {
    if (estado === "ligado") return;
    estado = "ligado";
    api.motivo = "ligada";
    if (carregado) return fila.splice(0).forEach(mandar);
    carregado = true;
    if (META) {
      // o "stub" oficial da Meta, sem script inline na página
      var f = window.fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
      if (!window._fbq) window._fbq = f;
      f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
      script("https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", META);
      window.fbq("track", "PageView");
    }
    if (GA4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", GA4);
      script("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4));
    }
    fila.splice(0).forEach(mandar);
  }

  function mandar(ev) {
    var d = ev.dados || {};
    if (ev.nome === "visualizou_captura") {
      if (META) window.fbq("trackCustom", "visualizou_captura", { origem: d.origem });
      if (GA4) window.gtag("event", "visualizou_captura", { origem: d.origem });
    } else if (ev.nome === "enviou_captura") {
      if (META) window.fbq("track", "Lead", {}, { eventID: d.event_id });
      if (GA4) window.gtag("event", "enviou_captura", { origem: d.origem });
    }
  }

  function talvez() {
    if (estado === "parado" && escolha() === "aceitou" && document.readyState === "complete") ligar();
  }

  function cookie(nome) {
    var m = document.cookie.match(new RegExp("(?:^|; )" + nome + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  }

  api.evento = function (nome, dados) {
    if (escolha() === "recusou" || estado === "recusado") return;
    var ev = { nome: nome, dados: dados };
    if (estado === "ligado") mandar(ev);
    else if (fila.length < 20) fila.push(ev);
  };

  api.dadosServidor = function (eventId) {
    if (estado !== "ligado") return null;
    var d = { medicao: "aceitou", event_id: eventId };
    var fbp = cookie("_fbp"), fbc = cookie("_fbc"), ga = cookie("_ga").replace(/^GA\d\.\d\./, "");
    if (fbp) d.fbp = fbp;
    if (fbc) d.fbc = fbc;
    if (/^\d+\.\d+$/.test(ga)) d.ga_client_id = ga;
    return d;
  };

  document.addEventListener("nave:consentimento", function (e) {
    if (e.detail && e.detail.escolha === "aceitou") {
      if (estado === "recusado") estado = "parado";
      talvez();
    } else {
      estado = "recusado";
      fila.length = 0;
      api.motivo = "recusou";
    }
  });

  if (escolha() === null && window.naveConsentimento) window.naveConsentimento.abrir();
  if (escolha() === "recusou") { estado = "recusado"; api.motivo = "recusou"; }

  function depoisDoLoad() {
    (window.requestIdleCallback || function (fn) { setTimeout(fn, 1500); })(talvez, { timeout: 4000 });
  }
  if (document.readyState === "complete") depoisDoLoad();
  else window.addEventListener("load", depoisDoLoad, { once: true });
})();

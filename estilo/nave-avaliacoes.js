/* NAVE · nota da comunidade, estrelas do GitHub e voto nas páginas de agentes (09/12/2026).
 *
 * Sem JavaScript ou sem API: a página mostra "Ainda sem avaliações" / "Ainda sem leitura" e "A votação ainda não está
 * aberta". Nada é semeado: número só aparece quando a API devolve dado real.
 *
 * API de avaliações, no mesmo app da captura:
 *   GET  {base}/agentes/resumo  -> { minimo_avaliacoes, agentes: { slug: { nota, avaliacoes, estrelas_github, ... } } }
 *   POST {base}/avaliacao       -> { agente, nota (1-5), site: "" }   201 nova|trocada · 422 · 429 bloqueado|limite
 * Endereço: NAVE_CONFIG.capturaApi (config.js) sem o "/captura" do fim. Teste local: ?api=local (só em 127.0.0.1).
 * Os textos vêm em data-* do HTML gerado, então a troca de idioma sem recarregar (evento nave:idioma) só reaplica.
 */
(function () {
  "use strict";
  var LOCAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  var q = new URLSearchParams(location.search);
  var cfg = window.NAVE_CONFIG || {};
  var base = String(cfg.capturaApi || "").replace(/\/captura\/?$/, "");
  if (LOCAL && q.get("api") === "local") base = "http://127.0.0.1:8790/api";
  if (!/^https?:\/\//.test(base)) return; // sem API: fica o estado estático

  var resumo = null;
  var lingua = function () { return document.documentElement.lang || "pt-BR"; };
  var umaCasa = function (n) { return n.toLocaleString(lingua(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }); };
  var compacto = function (n) {
    try { return new Intl.NumberFormat(lingua(), { notation: "compact", maximumFractionDigits: 1 }).format(n); }
    catch (_) { return String(n); }
  };

  function aplicar(raiz) {
    if (!resumo) return;
    var ag = resumo.agentes || {};
    raiz.querySelectorAll("[data-ag-nota]").forEach(function (el) {
      var a = ag[el.getAttribute("data-ag-nota")];
      if (!a || typeof a.nota !== "number") return; // menos de 5 votos: continua "Ainda sem avaliações"
      var txt = el.querySelector("[data-ag-nota-txt]");
      var n = (el.getAttribute("data-n") || "{n}").replace("{n}", a.avaliacoes.toLocaleString(lingua()));
      if (txt) txt.textContent = umaCasa(a.nota) + " · " + n;
      var est = el.querySelector("[data-ag-estrelas]");
      if (est) est.style.setProperty("--nota", String(Math.max(0, Math.min(5, a.nota))));
      var u = el.querySelector(":scope > svg use");
      if (u) u.setAttribute("href", "#i-estrela-cheia"); // estrela cheia quando há nota real
      el.classList.add("tem-nota");
    });
    raiz.querySelectorAll("[data-ag-gh]").forEach(function (el) {
      var repo = el.getAttribute("data-ag-gh");
      var a = null;
      for (var s in ag) if (ag[s].repo === repo && typeof ag[s].estrelas_github === "number") { a = ag[s]; break; }
      var txt = el.querySelector("[data-ag-gh-txt]");
      if (a && txt) txt.textContent = (el.getAttribute("data-n") || "{n}").replace("{n}", compacto(a.estrelas_github));
    });
  }

  function ligarVoto(raiz) {
    raiz.querySelectorAll("form[data-ag-votar]").forEach(function (f) {
      if (f.dataset.ligado) return;
      f.dataset.ligado = "1";
      f.hidden = false;
      var fechado = f.parentNode.querySelector("[data-ag-votar-fechado]");
      if (fechado) fechado.hidden = true;
      var msg = f.querySelector("[data-ag-votar-msg]");
      var botao = f.querySelector("button[type=submit]");
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var marcada = f.querySelector("input[name=nota]:checked");
        if (!marcada) { msg.textContent = f.dataset.votarEscolha; return; }
        botao.disabled = true;
        fetch(base + "/avaliacao", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ agente: f.getAttribute("data-ag-votar"), nota: parseInt(marcada.value, 10), site: f.elements.site.value })
        }).then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) { return { s: r.status, j: j }; });
        }).then(function (x) {
          if (x.s === 201) msg.textContent = x.j.resultado === "trocada" ? f.dataset.votarTroca : f.dataset.votarOk;
          else if (x.s === 429) msg.textContent = x.j.erro === "bloqueado" ? f.dataset.votarBloq : f.dataset.votarLim;
          else msg.textContent = f.dataset.votarErro;
          if (x.s === 201 || x.j.erro === "bloqueado") carregar(true); // bloqueio tira o voto da média
        }).catch(function () {
          msg.textContent = f.dataset.votarErro;
        }).then(function () { botao.disabled = false; });
      });
    });
  }

  function carregar(denovo) {
    if (!document.querySelector("[data-ag-nota], [data-ag-gh]")) return;
    fetch(base + "/agentes/resumo", { cache: denovo ? "reload" : "default" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.ok) { resumo = j; aplicar(document); } })
      .catch(function () {}); // API fora do ar: fica o estado estático
  }

  function iniciar() { ligarVoto(document); carregar(false); }
  document.addEventListener("nave:idioma", function () { ligarVoto(document); aplicar(document); });
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", iniciar) : iniciar();
})();

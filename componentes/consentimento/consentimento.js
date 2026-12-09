
(function () {
  "use strict";
  var CHAVE = "nave_consentimento";
  var VERSAO = 1;                       // sobe junto com a versão da Política de Cookies
  var VALIDADE = 365 * 24 * 3600 * 1000; // 12 meses
  var FERRAMENTAS = [];

  var caixa = document.querySelector("[data-consentimento]");
  if (!caixa) return;
  var origem = null;                    // quem abriu (para devolver o foco)

  function ler() {
    try {
      var v = JSON.parse(localStorage.getItem(CHAVE) || "null");
      if (!v || v.versao_politica !== VERSAO || !(Date.now() - Date.parse(v.data) < VALIDADE)) return null;
      return v.escolha === "aceitou" || v.escolha === "recusou" ? v.escolha : null;
    } catch (e) { return null; }
  }

  function mostrarEstado() {
    var atual = ler();
    caixa.querySelectorAll("[data-estado]").forEach(function (p) { p.hidden = p.getAttribute("data-estado") !== atual; });
  }

  function abrir(quem) {
    origem = quem || null;
    mostrarEstado();
    // no começo do <body>, logo depois do "Pular para o conteúdo": quem usa teclado chega nele primeiro
    var pular = document.querySelector(".skip-link");
    if (caixa.parentNode !== document.body) {
      if (pular && pular.parentNode === document.body) pular.after(caixa); else document.body.prepend(caixa);
    }
    caixa.hidden = false;
    requestAnimationFrame(function () { caixa.classList.add("aberto"); });
    if (origem) caixa.querySelector("[data-escolha]").focus();
  }

  function fechar() {
    caixa.classList.remove("aberto");
    caixa.hidden = true;
    if (origem && document.contains(origem)) origem.focus();
    origem = null;
  }

  function escolher(escolha) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify({ escolha: escolha, versao_politica: VERSAO, data: new Date().toISOString() }));
    } catch (e) { /* sem armazenamento: vale só nesta visita */ }
    fechar();
    document.dispatchEvent(new CustomEvent("nave:consentimento", { detail: { escolha: escolha } }));
  }

  caixa.addEventListener("click", function (e) {
    var b = e.target.closest("[data-escolha]");
    if (b) escolher(b.getAttribute("data-escolha"));
  });
  caixa.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); fechar(); }
  });
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cookies-abrir]");
    if (b) { e.preventDefault(); abrir(b); }
  });

  // o botão "Preferências de cookies" do rodapé só aparece com JavaScript (sem JS não há medição nenhuma)
  document.querySelectorAll("[data-cookies-abrir]").forEach(function (b) { b.hidden = false; });

  window.naveConsentimento ={ escolha: ler, abrir: function () { abrir(null); }, versao: VERSAO };

  var pedido = /(?:^|[?&])cookies=mostrar(?:&|$)/.test(location.search.slice(1));
  if (pedido || (FERRAMENTAS.length && !ler())) abrir(null);
})();

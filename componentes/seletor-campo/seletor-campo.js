
(function () {
  "use strict";
  var selects = document.querySelectorAll("select[data-seletor-campo]");
  if (!selects.length) return;

  var NS = "http://www.w3.org/2000/svg";
  var MARGEM = 12;
  var abertos = [];

  function svg(cls, d, larg) {
    var s = document.createElementNS(NS, "svg");
    s.setAttribute("class", cls);
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("fill", "none");
    s.setAttribute("stroke", "currentColor");
    s.setAttribute("stroke-width", larg);
    s.setAttribute("stroke-linecap", "round");
    s.setAttribute("stroke-linejoin", "round");
    s.setAttribute("aria-hidden", "true");
    s.setAttribute("focusable", "false");
    var p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    s.appendChild(p);
    return s;
  }

  var semAcento = function (t) { return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };

  Array.prototype.forEach.call(selects, function (sel, n) {
    var base = sel.id || "seletor-campo-" + n;
    var rotulo = sel.id && document.querySelector('label[for="' + sel.id + '"]');
    if (rotulo && !rotulo.id) rotulo.id = base + "-rotulo";

    var caixa = document.createElement("div");
    caixa.className = "seletor-campo";
    sel.parentNode.insertBefore(caixa, sel);
    caixa.appendChild(sel);

    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "field-input sc-botao";
    botao.id = base + "-botao";
    botao.setAttribute("role", "combobox");
    botao.setAttribute("aria-haspopup", "listbox");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-controls", base + "-lista");
    if (rotulo) botao.setAttribute("aria-labelledby", rotulo.id);
    else if (sel.getAttribute("aria-label")) botao.setAttribute("aria-label", sel.getAttribute("aria-label"));
    if (sel.getAttribute("aria-describedby")) botao.setAttribute("aria-describedby", sel.getAttribute("aria-describedby"));
    var valor = document.createElement("span");
    valor.className = "sc-valor";
    botao.appendChild(valor);
    botao.appendChild(svg("sc-seta", "M7 10l5 5 5-5", "2"));
    caixa.appendChild(botao);

    var lista = document.createElement("ul");
    lista.className = "sc-lista";
    lista.id = base + "-lista";
    lista.setAttribute("role", "listbox");
    lista.tabIndex = -1;
    if (rotulo) lista.setAttribute("aria-labelledby", rotulo.id);
    lista.hidden = true;
    caixa.appendChild(lista);

    // o <select> sai da vista e do Tab, mas continua no formulário
    sel.tabIndex = -1;
    sel.setAttribute("aria-hidden", "true");

    var ativo = -1;
    var busca = "", buscaRelogio = 0;

    function opcoes() { return Array.prototype.slice.call(sel.options); }
    function itens() { return Array.prototype.slice.call(lista.children); }
    function aberto() { return !lista.hidden; }

    // botão e lista sempre a partir das <option> (texto atual, já traduzido se for o caso)
    function desenhar() {
      var op = sel.options[sel.selectedIndex];
      valor.textContent = op ? op.textContent.trim() : "";
      botao.toggleAttribute("data-vazio", !op || op.value === "");
      lista.textContent = "";
      opcoes().forEach(function (o, i) {
        var li = document.createElement("li");
        li.className = "sc-op";
        li.id = base + "-op-" + i;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", i === sel.selectedIndex ? "true" : "false");
        if (o.disabled) li.setAttribute("aria-disabled", "true");
        if (o.value === "") li.setAttribute("data-vazio", "");
        var t = document.createElement("span");
        t.textContent = o.textContent.trim();
        li.appendChild(t);
        li.appendChild(svg("sc-check", "M5 12.5l4.5 4.5L19 7.5", "2.2"));
        lista.appendChild(li);
      });
      if (aberto()) destacar(ativo, false);
    }

    function destacar(i, rolar) {
      var l = itens();
      if (!l.length) return;
      i = Math.max(0, Math.min(l.length - 1, i));
      ativo = i;
      l.forEach(function (li, k) { li.toggleAttribute("data-ativo", k === i); });
      botao.setAttribute("aria-activedescendant", l[i].id);
      if (rolar !== false) l[i].scrollIntoView({ block: "nearest" });
    }

    function ajustar() {
      caixa.removeAttribute("data-abre");
      lista.style.maxHeight = "";
      lista.style.translate = "";
      // de lado: a lista não sai da tela (fica a 12 px da borda)
      var largura = document.documentElement.clientWidth;
      lista.style.animation = "none"; // mede o tamanho final, não o quadro da animação
      var r = lista.getBoundingClientRect(), dx = 0;
      lista.style.animation = "";
      if (r.left < MARGEM) dx = MARGEM - r.left;
      else if (r.right > largura - MARGEM) dx = largura - MARGEM - r.right;
      if (dx) lista.style.translate = Math.round(dx) + "px 0";
      var b = botao.getBoundingClientRect();
      var alto = lista.scrollHeight;
      var baixo = innerHeight - b.bottom - MARGEM;
      var barra = document.querySelector(".site-header .site-bar");
      var teto = barra ? Math.max(0, barra.getBoundingClientRect().bottom) : 0;
      var cima = b.top - teto - MARGEM;
      var paraCima = alto > baixo && cima > baixo;
      if (paraCima) caixa.setAttribute("data-abre", "cima");
      var espaco = paraCima ? cima : baixo;
      if (alto > espaco) lista.style.maxHeight = Math.max(132, Math.floor(espaco)) + "px";
    }

    function abrir(i) {
      if (sel.disabled) return;
      if (!aberto()) {
        abertos.forEach(function (f) { f(false); });
        desenhar();
        lista.hidden = false;
        caixa.setAttribute("data-aberto", "");
        botao.setAttribute("aria-expanded", "true");
        ajustar();
      }
      destacar(i == null ? Math.max(0, sel.selectedIndex) : i);
    }

    function fechar(devolverFoco) {
      if (!aberto()) return;
      lista.hidden = true;
      caixa.removeAttribute("data-aberto");
      caixa.removeAttribute("data-abre");
      botao.setAttribute("aria-expanded", "false");
      botao.removeAttribute("aria-activedescendant");
      if (devolverFoco) botao.focus();
    }
    abertos.push(function () { fechar(false); });

    function escolher(i) {
      var o = sel.options[i];
      if (!o || o.disabled) return;
      if (sel.selectedIndex !== i) {
        sel.selectedIndex = i;
        sel.dispatchEvent(new Event("input", { bubbles: true }));
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
      desenhar();
    }

    function procurar(letra) {
      clearTimeout(buscaRelogio);
      buscaRelogio = setTimeout(function () { busca = ""; }, 600);
      busca += semAcento(letra);
      var l = opcoes();
      var inicio = aberto() ? ativo : sel.selectedIndex;
      // a mesma letra repetida passa para o próximo item que começa com ela
      var repetida = busca.length > 1 && busca.split("").every(function (c) { return c === busca[0]; });
      var alvo = repetida ? busca[0] : busca;
      for (var k = 1; k <= l.length; k++) {
        var i = (inicio + (repetida || busca.length === 1 ? k : k - 1) + l.length) % l.length;
        if (semAcento(l[i].textContent.trim()).indexOf(alvo) === 0) return i;
      }
      return -1;
    }

    botao.addEventListener("click", function () { if (aberto()) fechar(false); else abrir(); });

    botao.addEventListener("keydown", function (e) {
      var k = e.key, n = sel.options.length;
      if (!aberto()) {
        if (k === "ArrowDown" || k === "ArrowUp" || k === "Enter" || k === " ") { e.preventDefault(); return abrir(); }
        if (k === "Home") { e.preventDefault(); return abrir(0); }
        if (k === "End") { e.preventDefault(); return abrir(n - 1); }
      } else {
        if (e.altKey && k === "ArrowUp") { e.preventDefault(); escolher(ativo); return fechar(true); }
        var mapa = { ArrowDown: ativo + 1, ArrowUp: ativo - 1, Home: 0, End: n - 1, PageDown: ativo + 10, PageUp: ativo - 10 };
        if (k in mapa) { e.preventDefault(); return destacar(mapa[k]); }
        if (k === "Enter" || k === " ") { e.preventDefault(); escolher(ativo); return fechar(true); }
        if (k === "Escape") { e.preventDefault(); return fechar(true); }
        if (k === "Tab") { escolher(ativo); return fechar(false); }
      }
      if (k.length === 1 && k !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var i = procurar(k);
        if (i < 0) return;
        if (aberto()) destacar(i);
        else abrir(i);
      }
    });

    // clique na lista não tira o foco do botão
    lista.addEventListener("mousedown", function (e) { e.preventDefault(); });
    lista.addEventListener("click", function (e) {
      var li = e.target.closest(".sc-op");
      if (!li || li.getAttribute("aria-disabled") === "true") return;
      escolher(itens().indexOf(li));
      fechar(true);
    });
    lista.addEventListener("pointermove", function (e) {
      var li = e.target.closest(".sc-op");
      if (li && e.pointerType === "mouse") { var i = itens().indexOf(li); if (i !== ativo) destacar(i, false); }
    });

    botao.addEventListener("blur", function (e) {
      if (aberto() && !(e.relatedTarget && caixa.contains(e.relatedTarget))) fechar(false);
    });
    document.addEventListener("click", function (e) { if (aberto() && !caixa.contains(e.target)) fechar(false); });
    addEventListener("resize", function () { if (aberto()) ajustar(); });

    // foco no <select> (rótulo, resumo de erros, sel.focus() de outros scripts) vai para o botão
    sel.addEventListener("focus", function () { botao.focus(); });
    if (rotulo) rotulo.addEventListener("click", function (e) { e.preventDefault(); botao.focus(); });

    // copia o estado do <select>: inválido, desligado; e redesenha quando as opções ou os textos mudam
    function copiarEstado() {
      var inv = sel.getAttribute("aria-invalid");
      if (inv) botao.setAttribute("aria-invalid", inv); else botao.removeAttribute("aria-invalid");
      botao.disabled = sel.disabled;
      if (sel.disabled) fechar(false);
    }
    new MutationObserver(copiarEstado).observe(sel, { attributes: true, attributeFilter: ["aria-invalid", "disabled"] });
    new MutationObserver(desenhar).observe(sel, { childList: true, subtree: true, characterData: true });
    sel.addEventListener("change", desenhar);
    // reset do formulário volta o <select> sozinho; o botão acompanha depois
    if (sel.form) sel.form.addEventListener("reset", function () { setTimeout(desenhar, 0); });

    copiarEstado();
    desenhar();
  });
})();


(() => {
  "use strict";
  const card = document.getElementById("nave-card");
  const nomes = card ? [...card.querySelectorAll(".ponte-cena")].map((c) => c.dataset.cena) : [];
  if (nomes.length < 2 || !card.animate) return;

  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  const botao = document.querySelector(".ponte-pausa:not(.ponte-proxima)");
  const proxima = document.querySelector(".ponte-proxima");
  const raiz = document.documentElement;
  const SUAVE = "cubic-bezier(.2, .8, .2, 1)";
  const SEGURA = 5800; // tempo de cada tela na frente, em ms

  // ---------- Montagem da pilha ----------
  const baralho = document.createElement("div");
  baralho.className = "ponte-baralho";
  card.before(baralho);
  baralho.append(card);

  function mostrar(el, nome) {
    el.querySelectorAll("[data-cena-de]").forEach((e) => { e.hidden = e.dataset.cenaDe !== nome; });
    el.querySelectorAll("[data-cena-item]").forEach((e) => e.classList.toggle("ativo", e.dataset.cenaItem === nome));
    el.querySelectorAll(".ponte-cena").forEach((c) => { c.hidden = c.dataset.cena !== nome; });
  }
  function copia(nome) {
    const c = card.cloneNode(true);
    ["id", "role", "aria-label"].forEach((a) => c.removeAttribute(a));
    c.setAttribute("aria-hidden", "true");
    c.inert = true;
    c.querySelectorAll(".ponte-cena").forEach((e) => { if (e.dataset.cena !== nome) e.remove(); });
    c.querySelectorAll("[data-cena-de]").forEach((e) => { if (e.dataset.cenaDe !== nome) e.remove(); });
    c.querySelectorAll(".oculto, .entra, .aprovado, .ativo.ponte-precisa").forEach((e) => e.classList.remove("oculto", "entra", "aprovado", "ativo"));
    c.querySelector(".pm-digitando")?.classList.add("oculto");
    mostrar(c, nome);
    c.dataset.tela = nome;
    return c;
  }
  card.dataset.tela = nomes[0];
  mostrar(card, nomes[0]);
  // Ordem na pilha: [frente, atrás, mais atrás]
  const pilha = [card, ...nomes.slice(1).map(copia)];
  pilha.slice(1).forEach((c) => baralho.append(c));
  const posicionar = () => pilha.forEach((el, i) => { el.dataset.pos = i; });
  posicionar();
  // Pose da última posição: lida na primeira troca e guardada (ler a cada troca obrigava a recalcular o estilo da
  // pilha no meio dela; desempenho, 10/12)
  let poseFundo = null;

  // Idioma trocado: refaz as cópias a partir da janela original (que o i18n já traduziu)
  let ocupado = false, refazer = false;
  function refazerCopias() {
    refazer = false;
    pilha.forEach((el, i) => {
      if (el === card) return;
      const nova = copia(el.dataset.tela);
      nova.dataset.pos = i;
      el.replaceWith(nova);
      pilha[i] = nova;
    });
  }
  new MutationObserver(() => { if (ocupado) refazer = true; else refazerCopias(); })
    .observe(raiz, { attributes: true, attributeFilter: ["lang"] });

  // ---------- Relógio: só anda com a pilha à vista, a aba aberta e sem pausa ----------
  let visivel = false, pausado = false, saltar = false, acordar = null;
  const anima = () => !calmo.matches;
  const pode = () => visivel && !pausado && !document.hidden && anima();
  const mexeu = () => { if ((pode() || saltar) && acordar) { const r = acordar; acordar = null; r(); } };
  const quandoPuder = () => (pode() || saltar ? Promise.resolve() : new Promise((r) => { acordar = r; }));
  const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
  async function esperar(ms) { // devolve true se alguém pediu a próxima tela
    while (ms > 0 && !saltar) {
      await quandoPuder();
      const t = performance.now();
      await dormir(Math.min(ms, 120));
      if (pode()) ms -= performance.now() - t;
    }
    return saltar;
  }
  // pausar fora da tela pode; parar o que a pessoa vê, não)
  new IntersectionObserver(([e]) => { visivel = e.isIntersecting; mexeu(); }, { threshold: 0.15 }).observe(baralho);
  document.addEventListener("visibilitychange", mexeu);

  function pausar(sim) {
    pausado = sim;
    baralho.classList.toggle("ponte-parada", sim);
    botao?.toggleAttribute("data-parado", sim);
    baralho.getAnimations({ subtree: true }).forEach((a) => (sim ? a.pause() : a.play()));
    mexeu();
  }
  function botoes() {
    if (botao) botao.hidden = !anima();
    if (proxima) proxima.hidden = false;
  }
  botoes();
  botao?.addEventListener("click", () => pausar(!pausado));
  calmo.addEventListener?.("change", () => { botoes(); mexeu(); });

  // Pedir a próxima tela: botão ou arrastar a pilha para o lado
  function pedirProxima() {
    if (ocupado) return;
    saltar = true;
    if (acordar) { const r = acordar; acordar = null; r(); }
    if (!anima()) trocarSemAnimar();
  }
  proxima?.addEventListener("click", pedirProxima);
  let x0 = null;
  baralho.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
  baralho.addEventListener("pointerup", (e) => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 48) pedirProxima();
    x0 = null;
  });

  // ---------- Dentro da tela da frente ----------
  const cenaDe = (el) => el.querySelector(".ponte-cena:not([hidden])");
  // Mexe no DOM e desliza cada mensagem do lugar antigo para o novo (técnica FLIP)
  function mudar(cena, fn) {
    const vis = [...cena.children].filter((c) => c.offsetParent);
    const antes = vis.map((c) => c.getBoundingClientRect().top);
    fn();
    vis.forEach((c, k) => {
      if (!c.offsetParent) return;
      const d = antes[k] - c.getBoundingClientRect().top;
      if (Math.abs(d) > 1) c.animate([{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: 480, easing: SUAVE });
    });
  }
  function revelar(el) {
    el.classList.remove("oculto");
    el.classList.add("entra");
    el.addEventListener("animationend", () => el.classList.remove("entra"), { once: true });
  }
  function ultimaFala(cena) {
    const falas = [...cena.querySelectorAll(":scope > .pm.ia")];
    return falas.find((f) => f.querySelector(".pm-cartao")) || falas.at(-1);
  }
  const estado = (el, nome) => { el.dataset.estado = nome; };
  // Bonecos da tela que vem para a frente: nas cópias de trás eles só são desenhados na folga do navegador
  // (desempenho, 10/12); esta tela precisa deles já, em lotes pequenos
  const bonecos = (el) => customElements.get("nave-tripulante")?.desenharJa?.(el);
  function preparar(el) {
    bonecos(el);
    const cena = cenaDe(el);
    if (!cena) return;
    estado(el, "digitando");
    cena.classList.remove("aprovado");
    cena.querySelectorAll(".pm-linha[data-espera]").forEach((l) => l.classList.add("pendente"));
    el.querySelector(".ponte-precisa")?.classList.remove("ativo");
    ultimaFala(cena)?.classList.add("oculto");
    cena.querySelector(".pm-digitando")?.classList.remove("oculto");
  }
  function completar(el) {
    bonecos(el);
    const cena = cenaDe(el);
    if (!cena) return;
    estado(el, cena.classList.contains("aprovado") ? "pronto" : "espera");
    cena.querySelectorAll(".oculto").forEach((e) => e.classList.remove("oculto"));
    cena.querySelector(".pm-digitando")?.classList.add("oculto"); // tela completa: ninguém digitando
  }

  // O que acontece enquanto a tela está na frente (~6 s). Devolve cedo se pedirem a próxima.
  async function tocar(el, primeira) {
    const cena = cenaDe(el);
    const precisa = el.querySelector(".ponte-precisa");
    const dig = cena.querySelector(".pm-digitando");
    let gasto = 0;
    const passo = async (ms) => { gasto += ms; return esperar(ms); };
    if (!primeira) {
      if (await passo(1100)) return;
      mudar(cena, () => { dig?.classList.add("oculto"); revelar(ultimaFala(cena)); });
    } else {
      dig?.classList.add("oculto");
    }
    estado(el, "trabalha");
    if (await passo(primeira ? 1400 : 1000)) return;
    precisa?.classList.add("ativo");
    estado(el, "espera");
    if (await passo(1500)) return;
    const aprovar = cena.querySelector(".pm-cartao .acao-par span");
    aprovar?.classList.add("apertou");
    if (await passo(200)) return;
    aprovar?.classList.remove("apertou");
    cena.classList.add("aprovado");
    cena.querySelectorAll(".pm-linha[data-espera]").forEach((l) => l.classList.remove("pendente"));
    precisa?.classList.remove("ativo");
    estado(el, "pronto");
    await passo(Math.max(1200, SEGURA - gasto));
  }

  // ---------- A troca: a da frente passa e vai para o fundo; as outras sobem uma posição ----------
  function girar() {
    const sai = pilha.shift();
    pilha.push(sai);
    return sai;
  }
  function trocarSemAnimar() {
    saltar = false;
    const sai = girar();
    completar(sai);
    completar(pilha[0]);
    posicionar();
  }
  async function trocar() {
    ocupado = true;
    const sai = girar();
    const lado = raiz.dir === "rtl" ? 1 : -1; // sai para a esquerda (para a direita em árabe e hebraico)
    sai.style.transition = "none";
    sai.style.zIndex = 5; // segue por cima enquanto passa para o lado
    // a que estava no fundo ainda tem a pose da última posição (pilha já girou: ela é a penúltima da lista)
    const fundo = (poseFundo ??= getComputedStyle(pilha.at(-2)).transform);
    sai.dataset.pos = pilha.length - 1;
    pilha.forEach((el, i) => { if (el !== sai) el.dataset.pos = i; });
    // (normalmente já preparada no fim da troca anterior, para não mexer no DOM no primeiro quadro).
    const inteira = pausado;
    if (inteira) completar(pilha[0]); else if (pilha[0].dataset.estado !== "digitando") preparar(pilha[0]);
    // Antes era uma só com z-index no meio, e z-index obrigava a calcular cada quadro na linha principal.
    const lateral = `translate(${lado * 46}%, -2%) rotate(${lado * 8}deg) scale(.97)`;
    const ida = sai.animate([{ transform: "none" }, { transform: lateral }],
      { duration: 575, easing: "cubic-bezier(.3, 0, .2, 1)", fill: "forwards" });
    await ida.finished.catch(() => {});
    sai.style.zIndex = ""; // agora vai para baixo das outras (z-index da última posição)
    const volta = sai.animate([{ transform: lateral }, { transform: fundo === "none" ? "none" : fundo }],
      { duration: 675, easing: "cubic-bezier(.4, 0, .2, 1)" });
    ida.cancel();
    await volta.finished.catch(() => {});
    sai.style.transition = "";
    completar(sai);
    if (!pausado && anima() && pilha[1] !== sai) preparar(pilha[1]);
    ocupado = false;
    if (refazer) refazerCopias();
    return inteira;
  }

  async function rodar() {
    baralho.classList.add("ponte-viva");
    bonecos(pilha[1]);
    let primeira = true;
    for (;;) {
      await quandoPuder();
      if (!saltar) await tocar(pilha[0], primeira);
      if (!saltar) await quandoPuder();
      saltar = false;
      primeira = await trocar();
    }
  }
  if (anima()) rodar();
  else completar(card); // movimento reduzido: telas paradas e inteiras
  if (!anima()) calmo.addEventListener?.("change", function inicio() {
    if (!anima()) return;
    calmo.removeEventListener("change", inicio);
    rodar();
  });
})();

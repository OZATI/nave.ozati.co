
(() => {
  document.documentElement.classList.add("js");

  // Plano de voo: a linha enche com a rolagem e o tripulante anda nela até a decolagem (T-0).
  const voo = document.getElementById("voo");
  const lista = voo?.querySelector(".voo-etapas");
  if (!voo || !lista || !voo.querySelector(".voo-trilho")) return;
  const etapas = [...lista.children];
  const viajante = document.getElementById("viajante");
  const trilho = voo.querySelector(".voo-trilho");
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  // Um tripulante por trecho: [formato do <nave-tripulante>, token de cor do setor, capacete].
  // Trecho 0 = do T-5 ao T-4 (o azul de sempre); trecho 5 = chegou no T-0.
  const TRIPULANTES = [
    ["astronauta", "--setor-atendimento"],
    ["robo", "--setor-operacoes", true],
    ["polvo", "--setor-pessoas"],
    ["gota", "--setor-marketing"],
    ["planeta", "--setor-pesquisa"],
    ["estrela", "--setor-conteudo"],
  ];
  let pedido = 0, decolou = false, mexeu = false, parar, trecho = -1, troca, vez;
  const puff = document.createElement("span");
  puff.className = "voo-puff";
  trilho.append(puff);

  function vestir(i) {
    const [tipo, cor, capacete] = TRIPULANTES[Math.min(i, TRIPULANTES.length - 1)];
    viajante.setAttribute("tipo", tipo);
    viajante.toggleAttribute("capacete", !!capacete);
    viajante.style.setProperty("--trip-cor", `var(${cor})`);
    voo.style.setProperty("--puff-cor", `var(${cor})`);
  }
  // Puff: o tripulante encolhe e some numa nuvem; o próximo surge no meio dela.
  function trocar(i) {
    troca?.cancel();
    clearTimeout(vez);
    if (!mexeu || semMovimento.matches || !viajante.animate) { vestir(i); return; }
    troca = viajante.animate(
      [{ scale: 1, opacity: 1 }, { scale: 0.15, opacity: 0, offset: 0.42 }, { scale: 1.2, opacity: 1, offset: 0.72 }, { scale: 1, opacity: 1 }],
      { duration: 460, easing: "cubic-bezier(.3,.7,.3,1)" });
    vez = setTimeout(() => vestir(i), 190);
    puff.classList.remove("solta");
    void puff.offsetWidth; // reinicia a animação do puff
    puff.classList.add("solta");
  }

  // A linha termina no marco do T-0 (a altura da última etapa muda com o texto e a largura).
  function ajustar() {
    const ult = etapas[etapas.length - 1];
    trilho.style.bottom = "";
    const topo = parseFloat(getComputedStyle(trilho).top) || 0;
    trilho.style.bottom = Math.max(0, voo.offsetHeight - ult.offsetTop - topo) + "px";
  }
  function medir() {
    pedido = 0;
    const meio = innerHeight * 0.5;
    const caixa = trilho.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (meio - caixa.top) / caixa.height));
    voo.style.setProperty("--p", p.toFixed(4));
    let atual = -1;
    etapas.forEach((li, i) => { if (li.getBoundingClientRect().top + 40 <= meio) atual = i; });
    etapas.forEach((li, i) => { li.classList.toggle("passou", i < atual); li.classList.toggle("atual", i === atual); });
    const fim = atual === etapas.length - 1;
    if (viajante) {
      // Trecho = último marco (bolinha da linha) que o tripulante já cruzou. A bolinha fica a --centro do topo da etapa.
      const y = caixa.top + p * caixa.height, centro = parseFloat(getComputedStyle(trilho).top) || 0;
      let novo = 0;
      etapas.forEach((li, i) => { if (i && li.getBoundingClientRect().top + centro <= y + 1) novo = i; });
      if (novo !== trecho) { const primeira = trecho < 0; trecho = novo; primeira ? vestir(novo) : trocar(novo); }
      viajante.setAttribute("estado", fim ? "feliz" : mexeu ? "falando" : "parado");
      clearTimeout(parar);
      if (!fim) parar = setTimeout(() => viajante.setAttribute("estado", "parado"), 900);
    }
    if (fim && mexeu && !decolou) { decolou = true; window.naveEspaco?.saltar(1.4); } // T-0: decolagem
    if (atual < etapas.length - 1) decolou = false;
  }
  const agendar = () => { mexeu = true; pedido ||= requestAnimationFrame(medir); };
  addEventListener("scroll", agendar, { passive: true });
  addEventListener("resize", () => { ajustar(); agendar(); }, { passive: true });
  ajustar();
  medir();
  document.fonts?.ready.then(() => { ajustar(); medir(); });
})();

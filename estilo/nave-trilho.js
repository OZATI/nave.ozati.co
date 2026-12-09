/* Trilho de cartões com setas (seção 03, a tripulação).
   Mesma marcação do rail.js da ozati.co (data-rail no <ul>, data-rail-controls com data-rail-prev e
   data-rail-next), mas funciona da direita para a esquerda (árabe, hebraico, persa, urdu): lá o Chrome
   dá scrollLeft negativo, então a posição usa o valor absoluto e o sentido do passo se inverte.
   Nos extremos a seta fica com aria-disabled (não perde o foco de quem usa teclado).
   Sem JS: as setas ficam escondidas e o trilho rola com a barra nativa. */
(() => {
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)");
  for (const trilho of document.querySelectorAll("[data-rail]")) {
    const controles = document.querySelector(`[data-rail-controls="${trilho.dataset.rail}"]`);
    const anterior = controles?.querySelector("[data-rail-prev]");
    const proximo = controles?.querySelector("[data-rail-next]");
    if (!anterior || !proximo) continue;
    const rtl = () => getComputedStyle(trilho).direction === "rtl";
    // Um passo = largura de um cartão + o espaço entre eles.
    const passo = () => {
      const item = trilho.firstElementChild;
      const espaco = parseFloat(getComputedStyle(trilho).columnGap) || 0;
      return item ? item.getBoundingClientRect().width + espaco : trilho.clientWidth;
    };
    let pedido = 0;
    function atualizar() {
      pedido = 0;
      const max = trilho.scrollWidth - trilho.clientWidth;
      const rola = max > 2;
      controles.hidden = !rola;
      trilho.classList.toggle("has-controls", rola);
      const pos = Math.abs(trilho.scrollLeft);
      anterior.setAttribute("aria-disabled", String(pos <= 2));
      proximo.setAttribute("aria-disabled", String(pos >= max - 2));
    }
    function mover(sentido, botao) {
      if (botao.getAttribute("aria-disabled") === "true") return;
      trilho.scrollBy({ left: sentido * passo() * (rtl() ? -1 : 1), behavior: semMovimento.matches ? "auto" : "smooth" });
    }
    anterior.addEventListener("click", () => mover(-1, anterior));
    proximo.addEventListener("click", () => mover(1, proximo));
    trilho.addEventListener("scroll", () => { pedido ||= requestAnimationFrame(atualizar); }, { passive: true });
    new ResizeObserver(atualizar).observe(trilho);
    atualizar();
  }
})();

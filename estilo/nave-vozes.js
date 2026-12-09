/* Mural "Você não está sozinho nisso" (seção #vozes): as frases sobem devagar, em laço.
   Duplica a lista para o laço não ter emenda; a cópia fica escondida do leitor de tela e fora do Tab (inert).
   Não anda: sem JS, com "menos movimento" no sistema ou com carga leve. Aí o mural fica parado e inteiro.
   Liga só depois que a pessoa mexe na página e a seção chega perto da vista. Para: com o botão Pausar, no hover, no foco do teclado e quando a seção sai da tela. */
(() => {
  const sec = document.getElementById("vozes");
  const janela = sec?.querySelector(".vozes-janela");
  const trilho = janela?.querySelector(".vozes-trilho");
  const lista = trilho?.querySelector(".vozes-mural");
  const botao = sec?.querySelector(".vozes-pausa");
  if (!lista || !botao) return;
  const menos = matchMedia("(prefers-reduced-motion: reduce)");
  if (menos.matches || document.documentElement.dataset.carga === "leve") return;

  const VELOCIDADE = 26; // px por segundo
  let copia;
  function copiar() {
    copia?.remove();
    copia = lista.cloneNode(true);
    copia.classList.add("vozes-copia");
    copia.setAttribute("aria-hidden", "true");
    copia.inert = true;
    trilho.append(copia);
  }
  // a duração vem da altura da lista, lida do ResizeObserver (sem forçar layout)
  const medir = new ResizeObserver(([e]) => {
    const alt = e.borderBoxSize?.[0]?.blockSize || e.contentRect.height;
    sec.style.setProperty("--vozes-dur", Math.max(30, alt / VELOCIDADE).toFixed(1) + "s");
  });

  // Só liga quando a seção chega a uma tela de distância, vindo de cima (assim a carga da página não paga a cópia
  // e a troca de altura do mural acontece fora da vista, sem empurrar o que a pessoa está lendo).
  const ligar = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || e.boundingClientRect.top < 0) return;
    ligar.disconnect();
    copiar();
    medir.observe(lista);
    sec.classList.add("anda");
    botao.hidden = false;
    new IntersectionObserver(([v]) => sec.classList.toggle("fora", !v.isIntersecting)).observe(janela);
    // o i18n troca os textos só da lista original: refaz a cópia no idioma novo
    document.addEventListener("nave:idioma", copiar);
  }, { rootMargin: "0px 0px 100% 0px" });
  // e só depois que a pessoa mexe na página (rolar, tocar, tecla): a carga inicial fica sem esse trabalho
  const mexeu = () => { for (const t of GATILHOS) removeEventListener(t, mexeu); ligar.observe(sec); };
  const GATILHOS = ["scroll", "pointerdown", "keydown", "wheel", "touchstart"];
  for (const t of GATILHOS) addEventListener(t, mexeu, { passive: true });

  botao.addEventListener("click", () => {
    const parado = sec.classList.toggle("parado");
    botao.querySelector("use")?.setAttribute("href", parado ? "#i-tocar" : "#i-pausa");
  });
  // foco do teclado dentro do mural: o laço para, volta ao começo e a janela rola até o link (nada fica fora de vista)
  janela.addEventListener("focusin", (e) => {
    sec.classList.add("focado");
    e.target.scrollIntoView({ block: "nearest", behavior: "instant" });
  });
  janela.addEventListener("focusout", (e) => {
    if (janela.contains(e.relatedTarget)) return;
    sec.classList.remove("focado");
    janela.scrollTop = 0;
  });
  menos.addEventListener("change", (e) => {
    if (!e.matches) return;
    ligar.disconnect();
    sec.classList.remove("anda");
    copia?.remove();
    botao.hidden = true;
  });
})();

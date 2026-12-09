// Transição da barra de navegação (estilo Bonança / Apple):
// No topo da página (scrollY <= 24), a barra fica ampla, transparente e rente ao topo.
// Ao rolar (scrollY > 24), ganha a classe .slim, flutua em cápsula de vidro líquido com contorno fino e sombra suave.
(function initNavTransition() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let ticking = false;

  function update() {
    header.classList.toggle('slim', window.scrollY > 24);
    ticking = false;
  }

  update();
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
})();

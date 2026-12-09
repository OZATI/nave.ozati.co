/* Tema claro e escuro da NAVE, no padrão da ozati.co: interruptor "Tema escuro" na base do rodapé
   (classes .f-prefs e .f-theme-* de lib-ozati/footer-controls.css) e botão sol/lua no topo
   ([data-tema-botao], aria-pressed="true" = escuro). Os dois ficam sempre iguais.
   - Sem escolha, a página segue o aparelho: os tokens da ozati usam light-dark().
   - A escolha fica no navegador (localStorage "nave_tema" = claro | escuro) e vira data-tema no <html>,
     que os tokens da ozati já entendem. O script curto no <head> aplica a escolha antes da pintura, sem piscar.
   - Sem JavaScript, o controle fica escondido e a página segue o aparelho.
   - Avisa os canvas (estrelas, partículas, constelação, escotilhas) com o evento "nave:tema", para relerem as cores. */
(() => {
  const CHAVE = 'nave_tema'
  const root = document.documentElement
  const sistema = matchMedia('(prefers-color-scheme: dark)')
  const controles = document.querySelectorAll('[data-tema-controle]')
  const botoes = document.querySelectorAll('[data-tema-botao]')
  const avisar = () => document.dispatchEvent(new CustomEvent('nave:tema'))

  function aplicar(tema) {
    root.setAttribute('data-tema', tema)
    avisar()
  }

  function sincronizar() {
    const escolhido = root.getAttribute('data-tema')
    const escuro = escolhido ? escolhido === 'escuro' : sistema.matches
    controles.forEach((form) => {
      const entrada = form.querySelector('input[name="tema"]')
      if (entrada) entrada.checked = escuro
    })
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(escuro)))
  }

  function escolher(tema) {
    try { localStorage.setItem(CHAVE, tema) } catch {}
    aplicar(tema)
  }

  botoes.forEach((b) => {
    b.addEventListener('click', () => escolher(b.getAttribute('aria-pressed') === 'true' ? 'claro' : 'escuro'))
    b.hidden = false
  })

  controles.forEach((form) => {
    form.addEventListener('submit', (e) => e.preventDefault())
    form.addEventListener('change', (e) => {
      if (e.target.name !== 'tema') return
      escolher(e.target.checked ? 'escuro' : 'claro')
    })
    form.hidden = false
  })

  // Aparelho mudou de tema: sem escolha salva, a página acompanha (CSS) e os canvas releem as cores
  sistema.addEventListener?.('change', () => {
    sincronizar()
    if (!root.hasAttribute('data-tema')) avisar()
  })
  // Escolha feita em outra aba
  addEventListener('storage', (e) => {
    if (e.key === CHAVE && (e.newValue === 'claro' || e.newValue === 'escuro')) aplicar(e.newValue)
  })
  new MutationObserver(sincronizar).observe(root, { attributes: true, attributeFilter: ['data-tema'] })
  sincronizar()
})()

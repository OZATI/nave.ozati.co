/* Acordeão exclusivo: abrir uma pergunta fecha a que estava aberta.
   O HTML já faz isso sozinho com <details name="faq"> (Chrome e Edge 120+, Safari 17.2+, Firefox 130+).
   Este script só age em navegador antigo, sem esse suporte: fecha os outros <details> de mesmo name.
   Teclado (Tab, Enter, Espaço) e leitor de tela continuam sendo os do próprio <details>/<summary>. */
(() => {
  if ('name' in HTMLDetailsElement.prototype) return
  document.addEventListener('toggle', (e) => {
    const aberto = e.target
    if (!(aberto instanceof HTMLDetailsElement) || !aberto.open) return
    const nome = aberto.getAttribute('name')
    if (!nome) return
    document.querySelectorAll('details[name]').forEach((d) => {
      if (d !== aberto && d.getAttribute('name') === nome) d.open = false
    })
  }, true) // "toggle" não sobe pela árvore: escuta na captura
})()

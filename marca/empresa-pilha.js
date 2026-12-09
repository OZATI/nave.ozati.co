// Seção 06: acende na lista da esquerda o cartão que está no topo da pilha (como a lista 01–04 do openbot.run).
const cartoes = [...document.querySelectorAll('.pilha .cartao')]
const passos = [...document.querySelectorAll('.empresa-passos li')]
if (cartoes.length && passos.length) {
  let pedido = 0
  const atualizar = () => {
    pedido = 0
    let ativo = 0
    // O cartão que já passou da metade de cima da tela é o da vez
    cartoes.forEach((c, i) => { if (c.getBoundingClientRect().top < innerHeight * 0.45) ativo = i })
    passos.forEach((p, i) => p.classList.toggle('ativo', i === ativo))
  }
  addEventListener('scroll', () => { if (!pedido) pedido = requestAnimationFrame(atualizar) }, { passive: true })
  addEventListener('resize', atualizar)
  atualizar()
}

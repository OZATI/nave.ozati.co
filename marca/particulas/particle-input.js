// O ponteiro é ouvido no palco inteiro: textos sobre o canvas não bloqueiam a interação.
// Os eventos são passivos para preservar a rolagem nativa no celular.
export function connectParticlePointer(canvas, target = canvas) {
  const state = { x: -9999, y: -9999, active: false };
  const update = (event) => {
    if (event.isPrimary === false) return;
    const rect = canvas.getBoundingClientRect();
    state.x = event.clientX - rect.left;
    state.y = event.clientY - rect.top;
    state.active = true;
  };
  const leave = () => { state.active = false; };
  const release = (event) => {
    if (event.pointerType !== 'mouse') leave();
  };
  const events = { pointerdown: update, pointermove: update, pointerup: release,
    pointerleave: leave, pointercancel: leave };
  for (const [type, listener] of Object.entries(events)) {
    target.addEventListener(type, listener, { passive: true });
  }
  return {
    state,
    destroy() {
      for (const [type, listener] of Object.entries(events)) {
        target.removeEventListener(type, listener);
      }
      leave();
    },
  };
}

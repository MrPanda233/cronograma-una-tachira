// Las revisiones automáticas (novedades, comentarios) solo corren si alguien está usando la página.
// Una pestaña olvidada a la vista no debe gastar pedidos al servidor durante horas.
const IDLE_MS = 10 * 60_000;
let lastUse = Date.now();

if (typeof window !== 'undefined') {
  const mark = () => {
    lastUse = Date.now();
  };
  for (const name of ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart', 'wheel']) {
    window.addEventListener(name, mark, { passive: true, capture: true });
  }
}

export const inUse = () => !document.hidden && Date.now() - lastUse < IDLE_MS;

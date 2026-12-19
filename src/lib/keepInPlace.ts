// Al tocar cualquier botón que abre o cierra un plegable, ese botón se queda en el mismo lugar de la pantalla.
// Si al abrir uno se cierra otro que está arriba, la página se acortaría y el que abriste se iría hacia arriba,
// fuera de la vista. Mientras dura la animación se corrige el desplazamiento para que no se mueva.
const FOLLOW_MS = 600;

function keepInPlace(el: HTMLElement) {
  const start = el.getBoundingClientRect().top;
  const until = performance.now() + FOLLOW_MS;
  let stopped = false;
  // Si la persona mueve la página mientras tanto, se deja de corregir.
  const stop = () => {
    stopped = true;
  };
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  for (const name of events) window.addEventListener(name, stop, { passive: true, once: true });

  const step = () => {
    if (stopped || !el.isConnected) return done();
    const diff = el.getBoundingClientRect().top - start;
    if (Math.abs(diff) >= 1) window.scrollBy({ top: diff, behavior: 'instant' });
    if (performance.now() < until) requestAnimationFrame(step);
    else done();
  };
  const done = () => {
    for (const name of events) window.removeEventListener(name, stop);
    if (stopped || !el.isConnected) return;
    // Por si igual quedó fuera de la pantalla: se lleva arriba, bajo la barra de secciones.
    const top = el.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight - 80) {
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollBy({ top: top - 90, behavior: smooth ? 'smooth' : 'instant' });
    }
  };
  requestAnimationFrame(step);
}

export function keepTogglesInPlace() {
  document.addEventListener(
    'click',
    event => {
      const button = (event.target as Element | null)?.closest?.('button[aria-expanded]');
      if (button instanceof HTMLElement) keepInPlace(button);
    },
    true,
  );
}

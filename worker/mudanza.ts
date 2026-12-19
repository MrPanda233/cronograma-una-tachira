// Worker aparte que queda en la dirección vieja (cronograma-una-tachira) y manda todo a la nueva.
// Al panel le pasa la puerta abierta: así nadie tiene que volver a usar el enlace con la llave.
const NEW_SITE = 'https://portal-estudiantil-tachira.hsi281.workers.dev';

const go = (location: string) =>
  new Response(null, { status: 302, headers: { location, 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' } });

export default {
  fetch(request: Request): Response {
    const url = new URL(request.url);

    // La cookie de la puerta solo se manda a /api/admin, por eso el panel pasa primero por aquí.
    if (url.pathname === '/api/admin/pase') {
      const door = /(?:^|;\s*)puerta=([a-f0-9]{48})/.exec(request.headers.get('Cookie') ?? '')?.[1];
      return go(`${NEW_SITE}/admin${door ? `?pase=${door}` : ''}`);
    }
    // Se pasa por una página propia y no por una redirección directa: si el enlace se abrió desde
    // WhatsApp, el navegador no manda la cookie (SameSite=Strict) hasta que la navegación sale de aquí.
    if (url.pathname === '/admin' && !url.searchParams.has('llave'))
      return new Response('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/api/admin/pase">', {
        headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
      });

    return go(`${NEW_SITE}${url.pathname}${url.search}`);
  },
};

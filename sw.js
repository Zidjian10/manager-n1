// La web se ha mudado: este service worker sustituye al del juego, lleva lo abierto a la dirección nueva y se da de baja.
const NUEVA = 'https://basketmanager.github.io/';
const nueva = (url) => {
  const u = new URL(url);
  return NUEVA + u.pathname.replace(/^\/manager-n1\/?/, '') + u.search;
};
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      await self.clients.claim();
      const abiertas = await self.clients.matchAll({ type: 'window' });
      await self.registration.unregister();
      await Promise.all(abiertas.map((c) => c.navigate(nueva(c.url)).catch(() => {})));
    })(),
  ),
);
self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') e.respondWith(Response.redirect(nueva(e.request.url), 302));
});

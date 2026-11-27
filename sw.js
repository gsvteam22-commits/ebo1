/* =========================================================
   EFECTO BUENA ONDA — Service Worker de retirada (27/11/2026)
   La web antigua registraba un service worker (PWA) desde script.js.
   La web nueva no lo usa: este archivo sustituye al anterior para que,
   en los navegadores que lo tenían instalado, borre sus cachés, se
   desinstale y recargue las pestañas abiertas con la versión actual.
   Nadie vuelve a registrarlo. Original en legado-26.11_apartado.
   ========================================================= */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('ebo-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});

// Sin manejador de 'fetch': todas las peticiones van directas a la red.

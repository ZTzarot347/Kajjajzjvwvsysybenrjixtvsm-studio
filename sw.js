/* Naikkan angka VERSI setiap kali Anda mengubah file, supaya HP mengambil versi baru. */
const VERSI = 'studio-offline-v1';
const ASET = ['./', 'index.html', 'manifest.webmanifest',
  'icons/favicon-48.png', 'icons/apple-touch-icon.png',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI)
    .then(c => c.addAll(ASET.map(u => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('studio-offline-') && n !== VERSI).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSI).then(async c =>
    (await c.match(r, { ignoreSearch: true })) ||
    fetch(r).catch(() => r.mode === 'navigate' ? c.match('index.html') : Response.error())));
});

const CACHE_NAME = 'metas-2027-shell-v2';
const SHELL_FILES = [
  './',
  './index.html',
  './config.js',
  './vendor/tailwind-3.4.17.js',
  './vendor/lucide-0.500.0.min.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(
        SHELL_FILES.map(url => cache.add(url).catch(() => {}))
      )
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Nunca interceptar nem guardar respostas das APIs ou login do Google
  if (
    url.hostname.endsWith('googleapis.com') ||
    url.hostname.endsWith('accounts.google.com')
  ) {
    return;
  }

  // Guardar apenas arquivos do próprio site
  if (url.origin !== self.location.origin) return;

  const isHtmlOrConfig =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('.html') ||
    url.pathname.endsWith('/config.js');

  if (isHtmlOrConfig) {
    // Rede primeiro, cache como reserva
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then(cached => cached || caches.match('./index.html'))
        )
    );
    return;
  }

  // Demais arquivos estáticos do próprio site: cache primeiro com atualização
  event.respondWith(
    caches.match(req).then(cached => {
      const netFetch = fetch(req)
        .then(res => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || netFetch;
    })
  );
});
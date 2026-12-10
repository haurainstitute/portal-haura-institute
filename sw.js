const CACHE_NAME = 'haura-institute-pwa-v3.0.0';
const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './db-config.js',
  './app.js',
  './manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    ).then(() => {
      // Beritahu semua tab klien bahwa aplikasi telah diperbarui
      return self.clients.matchAll({ type: 'window' }).then((clients) => {
        clients.forEach((client) => {
          client.postMessage({ type: 'SW_UPDATED', version: CACHE_NAME });
        });
      });
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.url.includes('script.google.com') || req.url.includes('generativelanguage.googleapis.com')) {
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});

// Menangani pesan dari halaman utama untuk menampilkan notifikasi sistem
self.addEventListener('message', (event) => {
  if (!event.data) return;
  if (event.data.type === 'SHOW_NOTIFICATION') {
    const { title, body, tag, url } = event.data;
    self.registration.showNotification(title || 'Haura Institute', {
      body: body || 'Ada pembaruan baru di portal.',
      tag: tag || 'haura-notif-' + Date.now(),
      icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' rx='28' fill='%230f4c81'/%3E%3Ctext x='64' y='80' font-family='sans-serif' font-size='54' font-weight='bold' fill='white' text-anchor='middle'%3EHI%3C/text%3E%3C/svg%3E",
      badge: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' rx='28' fill='%230d9488'/%3E%3Ctext x='64' y='80' font-family='sans-serif' font-size='54' font-weight='bold' fill='white' text-anchor='middle'%3EHI%3C/text%3E%3C/svg%3E",
      vibrate: [180, 90, 180],
      data: { url: url || './index.html' }
    });
  }
  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// Klik pada notifikasi membuka / memfokuskan aplikasi
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || './index.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});

// Periodic Background Sync (jika didukung perangkat Android/Chrome)
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'haura-bg-sync') {
    event.waitUntil(
      self.clients.matchAll({ type: 'window' }).then((clients) => {
        clients.forEach((c) => c.postMessage({ type: 'TRIGGER_CLOUD_POLL' }));
      })
    );
  }
});

// Service worker for the staff customer directory — caches the app shell
// (this page, the icon library, fonts, logos) so it opens with no signal,
// and never interferes with the Supabase API calls the page itself queues
// and retries when offline.
//
// The page itself (index.html) is network-first: always fetch the latest
// copy when there's a connection, falling back to the cached copy only
// when offline — otherwise a browser that cached an older version of this
// page could keep running outdated logic indefinitely (e.g. against a
// since-changed database schema) without ever reaching the real server,
// even though it looks "online". Other assets (fonts, icons, logos)
// rarely change, so those stay cache-first for speed.
const CACHE = 'hop-staff-v2';
const CORE = ['/staff/', '/logo-mark.png', '/logo-lockup.png'];
const PAGE_PATHS = ['/staff/', '/staff/index.html'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  if (req.url.includes('supabase.co')) return; // API calls: always network, handled by the page's own offline queue

  const url = new URL(req.url);
  const isPage = req.mode === 'navigate' || PAGE_PATHS.includes(url.pathname);

  if (isPage) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('/staff/', copy));
          }
          return res;
        })
        .catch(() => caches.match('/staff/'))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

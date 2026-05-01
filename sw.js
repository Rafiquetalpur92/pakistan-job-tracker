// ╔══════════════════════════════════════════════════════════╗
// ║         SPSC Alert — Service Worker v2.0                ║
// ║  PWA offline support · caching · push notifications     ║
// ╚══════════════════════════════════════════════════════════╝

const APP_VERSION  = 'v2.0';
const CACHE_NAME   = `spsc-alert-${APP_VERSION}`;
const OFFLINE_PAGE = './index.html';

// Assets to pre-cache on install
const PRECACHE_ASSETS = [
  './',
  './index.html',
  './sw.js',
];

// ── INSTALL ─────────────────────────────────────────────────
// Pre-cache core assets so the app works offline immediately
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())  // activate immediately
  );
});

// ── ACTIVATE ────────────────────────────────────────────────
// Delete old version caches when a new SW takes over
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key.startsWith('spsc-alert-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())  // take control of open tabs
  );
});

// ── FETCH ───────────────────────────────────────────────────
// Strategy: Cache First for same-origin, Network Only for external
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip external requests (EmailJS, Google Fonts, CDNs — must be live)
  if (url.origin !== self.location.origin) return;

  // Skip browser-extension requests
  if (url.protocol === 'chrome-extension:') return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      // Serve from cache immediately if available
      if (cached) {
        // Background revalidation — keep cache fresh (stale-while-revalidate)
        const fetchPromise = fetch(event.request)
          .then(networkResp => {
            if (networkResp && networkResp.status === 200) {
              const clone = networkResp.clone();
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
            }
            return networkResp;
          })
          .catch(() => {});  // silently ignore network errors during revalidation
        return cached;
      }

      // Not in cache — fetch from network and cache it
      return fetch(event.request)
        .then(networkResp => {
          if (!networkResp || networkResp.status !== 200 || networkResp.type === 'opaque') {
            return networkResp;
          }
          const clone = networkResp.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          return networkResp;
        })
        .catch(() => {
          // Offline fallback — serve index.html for navigation requests
          if (event.request.mode === 'navigate') {
            return caches.match(OFFLINE_PAGE);
          }
        });
    })
  );
});

// ── PUSH NOTIFICATIONS ───────────────────────────────────────
// Handles push messages from server (future feature)
self.addEventListener('push', event => {
  let data = {};
  try {
    data = event.data ? event.data.json() : {};
  } catch (e) {
    data = { title: '🔔 SPSC Alert', body: event.data ? event.data.text() : 'New job update!' };
  }

  const title = data.title || '🔔 SPSC Alert';
  const options = {
    body:    data.body    || 'A new government job was posted — tap to view!',
    icon:    data.icon    || './icon-192.png',
    badge:   data.badge   || './badge-72.png',
    image:   data.image   || undefined,
    vibrate: [100, 50, 100, 50, 200],
    tag:     data.tag     || 'spsc-job-alert',
    renotify: true,
    requireInteraction: false,
    data: {
      url:      data.url      || '/',
      jobTitle: data.jobTitle || '',
      dept:     data.dept     || '',
    },
    actions: [
      { action: 'view',     title: '👀 View Job'   },
      { action: 'save',     title: '🔖 Save Job'   },
      { action: 'dismiss',  title: '✕ Dismiss'     },
    ]
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// ── NOTIFICATION CLICK ───────────────────────────────────────
self.addEventListener('notificationclick', event => {
  event.notification.close();

  if (event.action === 'dismiss') return;

  const targetUrl = event.notification.data?.url || '/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then(clientList => {
        // Focus an existing tab if open
        for (const client of clientList) {
          if ('focus' in client) {
            client.focus();
            if (client.navigate) client.navigate(targetUrl);
            return;
          }
        }
        // No existing tab — open a new one
        if (clients.openWindow) {
          return clients.openWindow(targetUrl);
        }
      })
  );
});

// ── NOTIFICATION CLOSE ───────────────────────────────────────
self.addEventListener('notificationclose', event => {
  // Can be used for analytics — dismissed without clicking
});

// ── MESSAGE HANDLER ──────────────────────────────────────────
// Allows the app to communicate with the service worker
self.addEventListener('message', event => {
  if (!event.data) return;

  switch (event.data.type) {
    case 'SKIP_WAITING':
      // App triggered update — activate new SW immediately
      self.skipWaiting();
      break;

    case 'CLEAR_CACHE':
      // App requested cache clear (e.g. user tapped "Clear Data")
      caches.delete(CACHE_NAME).then(() => {
        event.ports[0]?.postMessage({ success: true });
      });
      break;

    case 'GET_VERSION':
      // App wants to know which SW version is running
      event.ports[0]?.postMessage({ version: APP_VERSION, cache: CACHE_NAME });
      break;
  }
});

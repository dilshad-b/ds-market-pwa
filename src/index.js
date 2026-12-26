export default {
  async fetch(request) {
    const url = new URL(request.url);
    const ICON_192 = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgv0MTF3A4FCjMrMTcZBRMilDU0vkcY3Q4EDsE0wlhdpG99OYcgc4DqHYT4Z_qMgxxHj4NbNn6kSwRT5Zlf7nR0MhESCH5zM7Fy6ivZ5MmYj2iOiG_HaIL5qMUnQHewfsz5449yx4JxrOuyPtGbLfHMDt1hN1A9szdAlWlGyYHOftrX-ysxByQypUMtVVX1/s192-c/84718.png';
    const ICON_512 = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgv0MTF3A4FCjMrMTcZBRMilDU0vkcY3Q4EDsE0wlhdpG99OYcgc4DqHYT4Z_qMgxxHj4NbNn6kSwRT5Zlf7nR0MhESCH5zM7Fy6ivZ5MmYj2iOiG_HaIL5qMUnQHewfsz5449yx4JxrOuyPtGbLfHMDt1hN1A9szdAlWlGyYHOftrX-ysxByQypUMtVVX1/s512-c/84718.png';

    if (url.pathname === '/manifest.json') {
      const manifest = {
        id: '/?m=1',
        name: 'DS MARKET - Online Store',
        short_name: 'DS MARKET',
        description: 'B2C Retail & B2B Wholesale Shopping App',
        start_url: '/?m=1',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#fefce8',
        theme_color: '#451a03',
        icons: [
          {
            src: ICON_192,
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: ICON_512,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      };
      return new Response(JSON.stringify(manifest), {
        headers: {
          'Content-Type': 'application/manifest+json; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'no-cache, must-revalidate'
        }
      });
    }

    if (url.pathname === '/sw.js') {
      const swCode = `
const CACHE_NAME = 'ds-market-pwa-v3';
self.addEventListener('install', function(event) {
  self.skipWaiting();
});
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function(event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(function() {
      return caches.match(event.request);
    })
  );
});
`;
      return new Response(swCode, {
        headers: {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Service-Worker-Allowed': '/',
          'Cache-Control': 'no-cache, must-revalidate'
        }
      });
    }

    return fetch(request);
  }
};

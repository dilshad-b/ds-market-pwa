export default {
  async fetch(request) {
    const url = new URL(request.url);
    const ICON_192_SRC = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5KbPIg0lWWp7cAr24ePiNsq1pb0kmhu_Iw0ilp3gVbf2Erx-KVuzLMhQ10twDiA7ZYSvR1oog5jTgcFaNveDuslrrM1XchqDKdilPvdD1fSpyp0skPDa0Pm0IF_FMB-YqrLVdODZP5b11U6PRkjAbx_8Qoo5OS5bo5Uddi9_8ODFkI0PxIp6uu0FAr3g7/s192-c-rp/84963.jpg';
    const ICON_512_SRC = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg5KbPIg0lWWp7cAr24ePiNsq1pb0kmhu_Iw0ilp3gVbf2Erx-KVuzLMhQ10twDiA7ZYSvR1oog5jTgcFaNveDuslrrM1XchqDKdilPvdD1fSpyp0skPDa0Pm0IF_FMB-YqrLVdODZP5b11U6PRkjAbx_8Qoo5OS5bo5Uddi9_8ODFkI0PxIp6uu0FAr3g7/s512-c-rp/84963.jpg';

    if (url.pathname === '/icon-192.png' || url.pathname === '/favicon.ico') {
      const imgRes = await fetch(ICON_192_SRC);
      return new Response(imgRes.body, {
        headers: {
          'Content-Type': 'image/png',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=86400'
        }
      });
    }

    if (url.pathname === '/icon-512.png') {
      const imgRes = await fetch(ICON_512_SRC);
      return new Response(imgRes.body, {
        headers: {
          'Content-Type': 'image/png',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': 'public, max-age=86400'
        }
      });
    }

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
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }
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
const CACHE_NAME = 'ds-market-pwa-v7';
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(['/?m=1', '/manifest.json', '/icon-192.png']).catch(function(){});
    }).then(function() { return self.skipWaiting(); })
  );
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
  try {
    if (new URL(event.request.url).origin !== self.location.origin) return;
  } catch (e) { return; }
  event.respondWith(
    fetch(event.request).catch(function() {
      return caches.match(event.request).then(function(r) {
        return r || caches.match('/?m=1');
      });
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

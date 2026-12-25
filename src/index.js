export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === '/manifest.json') {
      const manifest = {
        id: '/',
        name: 'DS MARKET - Online Store',
        short_name: 'DS MARKET',
        description: 'B2C Retail & B2B Wholesale Shopping App',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        display_override: ['standalone', 'minimal-ui'],
        orientation: 'portrait',
        background_color: '#1e2d3d',
        theme_color: '#1e2d3d',
        icons: [
          {
            src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijc5zeO897-QIGEJE7JtADIlkio0zF8hw8oQtCqfeaRyhsb0ttxON9jqUT7LmIzt5OCkDNzDKvK5vYNV9Ony7uxS7Cmj5nLe8k9bj9xhDhQm47zMw3t2G7Ch7q2zPXAE1MT0m_fdr8GWHpD-nHZEkfxhEzS5TJLWpTlY_ig9R820WZ5X4OF-n_-qJw5EmU/s192-c/82275.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEijc5zeO897-QIGEJE7JtADIlkio0zF8hw8oQtCqfeaRyhsb0ttxON9jqUT7LmIzt5OCkDNzDKvK5vYNV9Ony7uxS7Cmj5nLe8k9bj9xhDhQm47zMw3t2G7Ch7q2zPXAE1MT0m_fdr8GWHpD-nHZEkfxhEzS5TJLWpTlY_ig9R820WZ5X4OF-n_-qJw5EmU/s512-c/82275.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          }
        ]
      };
      return new Response(JSON.stringify(manifest), {
        headers: {
          'Content-Type': 'application/manifest+json; charset=utf-8',
          'Cache-Control': 'no-cache, must-revalidate'
        }
      });
    }

    if (url.pathname === '/sw.js') {
      const swCode = `
self.addEventListener('install', function() {
  self.skipWaiting();
});
self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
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
          'Cache-Control': 'no-cache'
        }
      });
    }

    return fetch(request);
  }
};

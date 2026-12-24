/* Service worker template: build.py fills in the version and the file list and writes ../sw.js.
   One page per language (index.html, en/index.html); only the languages this browser uses are stored.
   Same-origin files: network first, cache as fallback (so a new build shows at once when online).
   hanzi-writer and fonts from their CDNs: cache first, refreshed in the background. */
const PREFIX = 'mandarinladder-', CACHE = PREFIX + '0dfe82f38a', RUNTIME = PREFIX + 'runtime';
const FILES = ["manifest.webmanifest", "en/manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"], WARM = ["https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;700&display=swap"];   // WARM: CDN files (hanzi-writer, font styles) fetched ahead so they work offline after the first visit
const PAGES = ['index.html', 'en/index.html'], pageOf = url => PAGES[+/\/en\/(index\.html)?$/.test(new URL(url).pathname)];
/* the pages to fetch ahead: those open now, and those an older version had stored */
const wanted = () => Promise.all([self.clients.matchAll({ includeUncontrolled: true, type: 'window' }), ...PAGES.map(p => caches.match(p))])
  .then(([open, ...had]) => { const w = PAGES.filter((p, i) => had[i] || open.some(c => pageOf(c.url) === p)); return w.length ? w : [PAGES[0]]; });
self.addEventListener('install', e => {
  e.waitUntil(wanted().then(pages => caches.open(CACHE).then(c => c.addAll([...pages, ...FILES])))
    .then(() => caches.open(RUNTIME)).then(c => Promise.all(WARM.map(u => c.match(u).then(hit => hit || c.add(u)).catch(() => { /* offline or blocked: fetched later */ }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE && k !== RUNTIME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req.mode === 'navigate' ? pageOf(req.url) : req, copy)); }
      return res;
    }).catch(() => caches.match(req.mode === 'navigate' ? pageOf(req.url) : req, { ignoreSearch: true })));
    return;
  }
  if (/(^|\.)(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname)) {
    e.respondWith(caches.open(RUNTIME).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
  }
});

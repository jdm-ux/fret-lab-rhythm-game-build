// Keeps a copy of the game so it opens without a connection.
// Online, files always come from the server first, so an update is never hidden by an old copy.
// Your songs, scores and settings are stored elsewhere and are not touched here.
const CACHE = 'fretlab-files', PATIENCE = 2500;
const FILES = [
  './', 'manifest.webmanifest', 'css/fonts.css', 'css/style.css', 'fonts/Barlow-400-ext.woff2', 'fonts/Barlow-400.woff2',
  'fonts/Barlow-600-ext.woff2', 'fonts/Barlow-600.woff2', 'fonts/BarlowCondensed-500-ext.woff2', 'fonts/BarlowCondensed-500.woff2',
  'fonts/BarlowCondensed-600-ext.woff2', 'fonts/BarlowCondensed-600.woff2', 'fonts/BarlowCondensed-700-ext.woff2',
  'fonts/BarlowCondensed-700.woff2', 'fonts/PermanentMarker-400.woff2', 'js/main.js', 'js/audio/analyze.js', 'js/audio/engine.js',
  'js/audio/synth.js', 'js/audio/transport.js', 'js/audio/worker.js', 'js/core/bot.js', 'js/core/chart.js', 'js/core/drum.js', 'js/render/drumlane.js', 'js/core/engine.js',
  'js/core/notation.js', 'js/core/store.js', 'js/core/tempo.js', 'js/input/gamepad.js', 'js/input/input.js', 'js/input/touch.js',
  'js/modes/auto.js', 'js/modes/custom.js', 'js/modes/youtube.js', 'js/render/highway.js', 'js/render/notes.js',
  'js/render/stage.js', 'js/songs/arranger.js', 'js/songs/data.js', 'js/songs/more.js', 'js/songs/folk.js', 'js/songs/jazz.js', 'js/songs/classics.js', 'js/core/adaptive.js', 'js/ui/steady.js', 'js/ui/dom.js', 'js/ui/duel.js',
  'js/ui/editor.js', 'js/ui/install.js', 'js/ui/myaudio.js', 'js/ui/notes.js', 'js/ui/play.js', 'js/ui/settings.js',
  'js/ui/songs.js', 'js/ui/ytstudio.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/icon-maskable-512.png',
];

self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE); await c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))); await self.skipWaiting();
})()));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE), keep = new Set(FILES.map((f) => new URL(f, location).href));
  for (const r of await c.keys()) if (!keep.has(r.url)) await c.delete(r);
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url); url.search = ''; url.hash = '';
  if (e.request.method !== 'GET' || url.origin !== location.origin || !url.href.startsWith(self.registration.scope)) return; // YouTube and everything else: hands off
  if (url.pathname.endsWith('/index.html')) url.pathname = url.pathname.slice(0, -10);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), saved = await cache.match(url.href);
    const live = fetch(e.request.url, { cache: 'no-cache' }).then((r) => { if (r.ok && !r.redirected && saved) e.waitUntil(cache.put(url.href, r.clone())); return r; });
    if (!saved) return live;
    const slow = new Promise((ok) => setTimeout(ok, PATIENCE)); live.catch(() => {});
    const r = await Promise.race([live.catch(() => null), slow]); return r?.ok ? r : saved;
  })());
});

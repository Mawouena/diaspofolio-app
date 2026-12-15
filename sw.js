const CACHE = "diaspofolio-f8eb28b85d";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "licences.json", "config.json", "actus.json"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("diaspofolio-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  const live = ["licences.json", "config.json", "actus.json"].find(n => new URL(e.request.url).pathname.endsWith("/" + n));
  if (live) {
    e.respondWith(fetch(e.request, {cache: "no-store"}).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(live, copy)); } return r; }).catch(() => caches.match(live)));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});

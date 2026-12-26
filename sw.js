// Frakoblet: appen (skallet) lagres første gang. Dagboka ligger i IndexedDB på telefonen.
// Bump VERSION ved hver endring, til samme nummer som øverst i versjoner.js.
// sw.js må aldri være tom – da virker ikke appen uten nett.
const VERSION = "52";
const CACHE = "maskindagbok-v" + VERSION;
const SKALL = ["./", "./index.html", "./versjoner.js", "./manifest.webmanifest",
               "./icons/icon.svg", "./icons/icon-192.png", "./icons/icon-512.png",
               "./icons/maskable-512.png", "./icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SKALL.map(f => new Request(f, { cache: "reload" })))));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Nett først (forbi nettleserens egen mellomlagring), lagret utgave som reserve uten nett.
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req.url, { cache: "no-cache" })
      .then(r => { if (r.ok) { const kopi = r.clone(); caches.open(CACHE).then(c => c.put(req, kopi)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("./index.html")))
  );
});

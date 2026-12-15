const CACHE_NAME = "verduleria-v1";
const ARCHIVOS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./verduleria.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ARCHIVOS))
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
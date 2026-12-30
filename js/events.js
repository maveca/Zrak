"use strict";

async function cacheFiles() {
  const cache = await caches.open(CACHE);
  await cache.addAll(FILES);
}

async function clearOldCaches() {
  const names = await caches.keys();
  const obsolete = names.filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE);
  await Promise.all(obsolete.map((name) => caches.delete(name)));
}

async function cachedOrNetwork(request) {
  const cached = await caches.match(request, { cacheName: CACHE });
  return cached || fetch(request);
}

self.addEventListener("install", (event) => {
  event.waitUntil(cacheFiles());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(clearOldCaches());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") {
    return;
  }
  if (new URL(request.url).origin !== location.origin) {
    return;
  }

  event.respondWith(cachedOrNetwork(request));
});

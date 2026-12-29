const CACHE="zrak-pwa-v103";
const FILES=["./","./index.html","./manifest.webmanifest","./icon.svg","./assets/mountain-lake.jpg","./night-assets/mountain-lake-night.jpg","./assets/spodnja-idrija.jpg","./night-assets/spodnja-idrija-night.jpg","./assets/ljubljana-kongresni-trg.jpg","./night-assets/ljubljana-kongresni-trg-night.jpg","./assets/highway-traffic.jpg","./night-assets/highway-traffic-night.jpg","./assets/city-haze.jpg","./night-assets/city-haze-night.jpg","./assets/factory-smoke.jpg","./night-assets/factory-smoke-night.jpg"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin)e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));
});
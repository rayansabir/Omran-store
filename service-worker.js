const CACHE_NAME="omran-store-multi-v1";
const FILES=["./","./index.html","./items.html","./item.html","./order.html","./track.html","./admin.html","./style.css","./app.js","./manifest.json","./icon-192.svg","./icon-512.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(FILES)))});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

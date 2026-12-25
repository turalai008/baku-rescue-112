/* BAKU RESCUE: 112 — oflayn açılış üçün service worker */
const VERSION = 'br112-my2r9rqu';
const PRECACHE = ["./","./assets/index-DQwGzUhe.js","./assets/index-QuoMdn-v.css","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./index.html","./manifest.webmanifest","./models/LICENSE.txt","./models/cars/Textures/colormap.png","./models/cars/ambulance.glb","./models/cars/cone.glb","./models/cars/debris-bumper.glb","./models/cars/debris-door.glb","./models/cars/debris-plate-a.glb","./models/cars/debris-tire.glb","./models/cars/delivery.glb","./models/cars/firetruck.glb","./models/cars/hatchback-sports.glb","./models/cars/police.glb","./models/cars/sedan-sports.glb","./models/cars/sedan.glb","./models/cars/suv-luxury.glb","./models/cars/suv.glb","./models/cars/taxi.glb","./models/cars/truck-flat.glb","./models/cars/van.glb","./models/city/Textures/colormap.png","./models/city/building-a.glb","./models/city/building-b.glb","./models/city/building-c.glb","./models/city/building-d.glb","./models/city/building-e.glb","./models/city/building-f.glb","./models/city/building-g.glb","./models/city/building-h.glb","./models/city/building-i.glb","./models/city/building-j.glb","./models/city/building-k.glb","./models/city/building-l.glb","./models/city/building-m.glb","./models/city/building-n.glb","./models/city/building-skyscraper-a.glb","./models/city/building-skyscraper-b.glb","./models/city/building-skyscraper-c.glb","./models/city/building-skyscraper-d.glb","./models/city/building-skyscraper-e.glb","./models/people/Textures/colormap.png","./models/people/character-female-a.glb","./models/people/character-female-b.glb","./models/people/character-male-a.glb","./models/people/character-male-c.glb","./models/people/character-male-d.glb","./models/people/character-male-e.glb","./models/people/character-male-f.glb","./models/people/character-worker.glb"];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION).then((c) => c.addAll(Array.isArray(PRECACHE) ? PRECACHE : ['./'])).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put('./', copy));
        return res;
      }).catch(() => caches.match('./', { ignoreVary: true }).then((r) => r || caches.match('./index.html', { ignoreVary: true })))
    );
    return;
  }
  e.respondWith(
    caches.match(req, { ignoreVary: true, ignoreSearch: false }).then((hit) => hit || fetch(req).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copy));
      }
      return res;
    }))
  );
});

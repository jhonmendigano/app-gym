const CACHE = 'fierro-v2';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "abdomen_v.svg", "abdominales.svg", "abductor.svg", "curl.svg", "curl_femoral.svg", "curl_muneca.svg", "dominadas.svg", "elevacion_piernas.svg", "encogimientos.svg", "extension.svg", "face_pull.svg", "flexiones.svg", "fondos.svg", "giro_ruso.svg", "hip_thrust.svg", "hiperextension.svg", "inclinacion_lateral.svg", "jalon.svg", "laterales.svg", "pantorrilla.svg", "patada_polea.svg", "plancha.svg", "prensa.svg", "press_banca.svg", "press_inclinado.svg", "press_militar.svg", "remo.svg", "rumano.svg", "sentadilla.svg", "triceps_polea.svg", "trotar.svg", "zancada.svg"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then((res) => { const copy = res.clone(); caches.open(CACHE).then((c) => c.put('index.html', copy)); return res; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
    return res;
  }).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : undefined)));
});
self.addEventListener('notificationclick', (e) => { e.notification.close(); e.waitUntil(clients.matchAll({ type: 'window' }).then((cs) => cs.length ? cs[0].focus() : clients.openWindow('./'))); });

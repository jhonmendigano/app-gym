const CACHE = 'fierro-v1';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "img/abdomen_v.svg", "img/abdominales.svg", "img/abductor.svg", "img/curl.svg", "img/curl_femoral.svg", "img/curl_muneca.svg", "img/dominadas.svg", "img/elevacion_piernas.svg", "img/encogimientos.svg", "img/extension.svg", "img/face_pull.svg", "img/flexiones.svg", "img/fondos.svg", "img/giro_ruso.svg", "img/hip_thrust.svg", "img/hiperextension.svg", "img/inclinacion_lateral.svg", "img/jalon.svg", "img/laterales.svg", "img/pantorrilla.svg", "img/patada_polea.svg", "img/plancha.svg", "img/prensa.svg", "img/press_banca.svg", "img/press_inclinado.svg", "img/press_militar.svg", "img/remo.svg", "img/rumano.svg", "img/sentadilla.svg", "img/triceps_polea.svg", "img/trotar.svg", "img/zancada.svg"];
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

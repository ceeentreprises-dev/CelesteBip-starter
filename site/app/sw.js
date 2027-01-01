// Onyx Rix hors connexion. La coque de l'application est gardée sur l'appareil, rien d'autre.
const V = "rix-11", CORE = ["./", "style.css", "app.js", "parse.js", "onyx.js", "forms.js", "packs.js", "sound.js", "i18n.js", "flake.js", "manifest.webmanifest", "../fonts/fonts.css", "img/on_body.webp", "img/on_tail.webp", "img/on_mask.webp", "img/on_closed.webp", "img/on_happy.webp", "img/on_pop.webp", "img/on_talk.webp", "img/on_sad.webp", "img/b_night.webp", "img/b_dawn.webp", "img/b_day.webp", "img/b_dusk.webp", "img/paw.webp", "img/carillon.webp", "icon-192.png"];
addEventListener("install", e => e.waitUntil(caches.open(V).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: "reload" })).catch(() => { })))).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("rix-") && x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
const put = async (r, s) => { if (s.ok && s.type === "basic") (await caches.open(V)).put(r, s.clone()); return s; };
addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || r.headers.has("range")) return;
  if (r.mode === "navigate") { // la page : le réseau d'abord, la copie si le réseau traîne
    if (!u.pathname.startsWith(new URL("./", location).pathname)) return;
    e.respondWith((async () => { const net = fetch(r).then(s => put("./", s)); const wait = new Promise(ok => setTimeout(ok, 3500)); try { return await Promise.race([net, wait.then(() => caches.match("./"))]) || await net; } catch { return await caches.match("./") || Response.error(); } })()); return;
  }
  e.respondWith((async () => { const hit = await caches.match(r, { ignoreSearch: true }), net = fetch(r).then(s => put(r, s)); if (hit) { net.catch(() => { }); return hit; } return net; })());
});
addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => L[0] ? L[0].focus() : clients.openWindow("./"))); });
